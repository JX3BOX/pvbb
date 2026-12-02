<template>
    <ListLayout>
        <section class="m-legacy">
            <header class="m-legacy-hero">
                <div class="u-hero-copy">
                    <div v-if="doc" class="u-eyebrow">
                        <router-link :to="{ name: 'archive', query: { site } }">{{ sites[site] }}</router-link>
                        <span aria-hidden="true"> · </span>
                        <router-link :to="{ name: 'archive', query: { type: kind } }">{{ kinds[kind] }}</router-link>
                    </div>
                    <h1>{{ doc?.title || '往昔' }}</h1>
                    <div v-if="doc" class="u-meta">
                        <span v-if="doc.author">{{ doc.author }}</span>
                        <time v-if="doc.published_at">{{ archiveDate(doc.published_at) }}</time>
                        <span v-if="doc.category">{{ doc.category }}</span>
                    </div>
                </div>
            </header>
            <article class="m-legacy-shelf m-legacy-document" aria-labelledby="legacy-body-title">
                <header class="m-legacy-section-heading">
                    <el-icon aria-hidden="true"><Document /></el-icon>
                    <h2 id="legacy-body-title">正文</h2>
                </header>
                <el-skeleton v-if="loading" :rows="6" animated />
                <div v-else-if="error" role="alert">{{ error }} <el-button link @click="load">重试</el-button></div>
                <template v-else-if="doc">
                    <div v-if="doc.tags?.length" class="m-legacy-tags">
                        <el-tag v-for="tag in doc.tags" :key="tag" type="info" size="small">{{ tag }}</el-tag>
                    </div>
                    <div v-if="doc.body" class="u-text">{{ doc.body }}</div>
                    <section v-for="entry in entries" :key="entry.key" class="m-legacy-field">
                        <h3>{{ entry.label }}</h3>
                        <a v-if="historicalLink(entry.value)" :href="historicalLink(entry.value)" target="_blank" rel="noopener noreferrer">{{ entry.value }}</a>
                        <div v-else class="u-text" :class="{ 'is-multiline': entry.value.includes('\n') }">{{ entry.value }}</div>
                    </section>
                    <section v-if="doc.assets.length">
                        <h3>附件（{{ doc.assets.length }}）</h3>
                        <ul class="m-legacy-assets"><li v-for="asset in doc.assets" :key="asset.origin + asset.asset_id">
                            <a v-if="assetLink(asset)" :href="assetLink(asset)" target="_blank" rel="noopener noreferrer">{{ asset.filename || asset.original_path }}</a>
                            <span v-else>{{ asset.filename || asset.original_path }}（仅存记录）</span>
                            <small>#{{ asset.asset_id }}</small>
                        </li></ul>
                    </section>
                    <section v-if="doc.references.length"><h3>旧站头条收录</h3>
                        <ul><li v-for="ref in doc.references" :key="ref.portal_aid">{{ ref.title }} <small>{{ archiveDate(ref.published_at) }}</small></li></ul>
                    </section>
                </template>
            </article>
            <section v-if="doc && (repliesLoading || repliesError || total)" class="m-legacy-shelf m-legacy-discussion" aria-labelledby="legacy-discussion-title">
                <header class="m-legacy-section-heading">
                    <el-icon aria-hidden="true"><ChatDotRound /></el-icon>
                    <h2 id="legacy-discussion-title">历史讨论</h2>
                    <span v-if="total" class="u-count">{{ total.toLocaleString() }} 条回复</span>
                </header>
                <el-skeleton v-if="repliesLoading" :rows="2" animated />
                <div v-else-if="repliesError" role="alert">讨论加载失败。 <el-button link @click="loadReplies(replyPage)">重试</el-button></div>
                <template v-else>
                    <ol class="m-legacy-replies">
                        <li v-for="reply in replies" :key="reply.origin + reply.reply_id" class="m-legacy-reply">
                            <span class="u-avatar" aria-hidden="true">{{ Array.from(reply.author || '匿名')[0] }}</span>
                            <div class="u-byline">
                                <strong>{{ reply.author || '匿名' }}</strong>
                                <time v-if="reply.published_at" :datetime="archiveDate(reply.published_at)">{{ archiveDate(reply.published_at) }}</time>
                            </div>
                            <div v-if="reply.floor_no || reply.parent_post_id" class="u-reply-meta">
                                <span v-if="reply.parent_post_id">楼层点评</span>
                                <span v-if="reply.floor_no" class="u-floor">{{ reply.floor_no }} 楼</span>
                            </div>
                            <div class="u-reply-body">{{ reply.body }}</div>
                        </li>
                    </ol>
                    <el-pagination class="m-legacy-pages" background hide-on-single-page layout="prev, pager, next" :pager-count="5"
                        :current-page="replyPage" :page-size="20" :total="total" @current-change="loadReplies" />
                </template>
            </section>
        </section>
    </ListLayout>
</template>
<script>
import { ChatDotRound, Document } from "@element-plus/icons-vue";
import ListLayout from "@/layouts/ListLayout.vue";
import { getArchiveDocument, getArchiveReplies } from "@/service/legacy";
import { sites, kinds, historicalLink, archiveDate } from "./archive";

const internalFields = new Set(["slug", "parent", "首帖PID", "模块编号", "门户收录"]);
function fieldText(value) {
    if (Array.isArray(value)) return value.map(fieldText).join("\n");
    if (value && typeof value === "object") {
        if (value.aid) return ["附件 #" + value.aid, value["历史路径"]].filter(Boolean).join(" · ");
        return Object.entries(value).map(([key, item]) => key + " " + fieldText(item)).join("\n");
    }
    return String(value ?? "");
}
export default {
    name: "ArchiveDocument",
    components: { ChatDotRound, Document, ListLayout },
    props: { site: String, kind: String, id: String },
    data() {
        return { sites, kinds, doc: null, loading: true, error: "", sequence: 0,
            replies: [], replyPage: 1, total: 0, repliesLoading: false, repliesError: false, replySequence: 0 };
    },
    computed: {
        entries() {
            return Object.entries(this.doc?.fields || {}).filter(([key, value]) => !internalFields.has(key) && value !== "" && value != null)
                .map(([key, value]) => ({ key, label: key.replace(/ \([\w-]+\)$/, ""), value: fieldText(value) }));
        },
        attachmentUrls() {
            const urls = new Map();
            for (const value of Object.values(this.doc?.fields || {})) {
                const url = historicalLink(value?.["历史路径"]);
                if (value?.aid && url) urls.set(Number(value.aid), url);
            }
            return urls;
        },
        identity() { return [this.site, this.kind, this.id].join("/"); },
    },
    watch: { identity: { immediate: true, handler: "load" } },
    beforeUnmount() { this.sequence++; this.replySequence++; },
    methods: {
        archiveDate, historicalLink,
        assetLink(asset) {
            const path = asset.original_path || "";
            if (path.includes("*")) return "";
            return historicalLink(path) || this.attachmentUrls.get(asset.asset_id) || historicalLink(asset.metadata?.guid);
        },
        async load() {
            const seq = ++this.sequence;
            this.replySequence++;
            this.doc = null;
            this.total = 0;
            this.error = "";
            this.loading = true;
            try {
                const { data } = await getArchiveDocument(this.site, this.kind, this.id);
                if (seq !== this.sequence) return;
                this.doc = data.data;
                document.title = this.doc.title + " - " + sites[this.site] + " " + this.$t("pages.common.appendTitle");
                this.loadReplies(1);
            } catch (e) {
                if (seq === this.sequence) this.error = [400, 404].includes(e.response?.status) ? "归档内容不存在。" : "归档内容加载失败。";
            } finally { if (seq === this.sequence) this.loading = false; }
        },
        async loadReplies(page) {
            const seq = ++this.replySequence;
            this.replyPage = page;
            this.repliesLoading = true;
            this.repliesError = false;
            try {
                const { data } = await getArchiveReplies(this.site, this.kind, this.id, page);
                if (seq !== this.replySequence) return;
                this.replies = data.data.list;
                this.total = data.data.total;
            } catch { if (seq === this.replySequence) this.repliesError = true; }
            finally { if (seq === this.replySequence) this.repliesLoading = false; }
        },
    },
};
</script>
<style lang="less" src="./archive.less"></style>
