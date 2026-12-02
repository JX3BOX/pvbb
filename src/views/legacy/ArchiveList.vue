<template>
    <ListLayout>
        <section class="m-legacy">
            <header class="m-legacy-hero">
                <div class="u-hero-copy">
                    <span class="u-eyebrow">JX3PVE &amp; YYLMACRO</span>
                    <h1>往昔</h1>
                    <p>重访剑网3PVE站和剑网3超级宏官网，查找当年的攻略、宏作品和玩家日志。</p>
                </div>
            </header>

            <form class="m-legacy-search" role="search" @submit.prevent="filter">
                <span class="u-search-icon" aria-hidden="true"><el-icon><Search /></el-icon></span>
                <el-input v-model="draft" size="large" maxlength="100" clearable aria-label="检索关键词"
                    :placeholder="selected === 'headline' ? '搜索旧头条标题' : '搜索标题、作者或正文'" @clear="filter" />
                <el-button native-type="submit" class="u-btn">搜索</el-button>
            </form>

            <section class="m-legacy-shelf">
                <header class="m-legacy-shelf-head">
                    <h2 class="u-title">{{ $route.query.q ? '搜索结果' : '归档内容' }}</h2>
                    <span v-if="!loading && !error" class="u-count">共 {{ total.toLocaleString() }} 条</span>
                </header>
                <div class="m-legacy-filters">
                    <el-select v-model="site" placeholder="全部来源" aria-label="来源站点" @change="changeSite">
                        <el-option label="全部来源" value="" />
                        <el-option v-for="(label, key) in sites" :key="key" :value="key" :label="label" />
                    </el-select>
                    <el-select v-model="selected" placeholder="全部类型" aria-label="内容类型" @change="filter">
                        <el-option label="全部类型" value="" />
                        <el-option v-for="key in availableKinds" :key="key" :value="key" :label="kinds[key]" />
                    </el-select>
                </div>
                <el-skeleton v-if="loading" :rows="5" animated />
                <div v-else-if="error" role="alert">归档列表加载失败。 <el-button link @click="load">重试</el-button></div>
                <el-empty v-else-if="!rows.length" description="没有找到符合条件的内容" />
                <template v-else>
                    <div class="m-legacy-grid">
                        <article v-for="row in rows" :key="rowKey(row)" class="m-legacy-card">
                            <h3>
                                <router-link v-if="destination(row)" :to="destination(row)" target="_blank"
                                    rel="noopener noreferrer">{{ row.title }}</router-link>
                                <a v-else-if="historicalLink(row.original_url)" :href="historicalLink(row.original_url)"
                                    target="_blank" rel="noopener noreferrer">{{ row.title }} ↗</a>
                                <template v-else>{{ row.title }}</template>
                            </h3>
                            <p v-if="row.excerpt" class="u-excerpt">{{ row.excerpt }}</p>
                            <div class="u-meta">
                                <span class="u-meta-item u-meta-tag">
                                    <el-icon aria-hidden="true"><Monitor /></el-icon>
                                    {{ sites[row.site || 'jx3pve'] }}
                                </span>
                                <span class="u-meta-item u-meta-tag">
                                    <el-icon aria-hidden="true"><Document /></el-icon>
                                    {{ kinds[row.kind] || '旧站头条' }}
                                </span>
                                <span v-if="row.category" class="u-meta-item">
                                    <el-icon aria-hidden="true"><Folder /></el-icon>{{ row.category }}
                                </span>
                                <span v-if="row.author" class="u-meta-item">
                                    <el-icon aria-hidden="true"><User /></el-icon>{{ row.author }}
                                </span>
                                <time v-if="row.published_at" class="u-meta-item">
                                    <el-icon aria-hidden="true"><Calendar /></el-icon>{{ archiveDate(row.published_at) }}
                                </time>
                                <span v-if="row.portal_aid && !row.target_id" class="u-meta-item">
                                    <el-icon aria-hidden="true"><Link /></el-icon>历史外链
                                </span>
                            </div>
                        </article>
                    </div>
                    <el-pagination class="m-legacy-pages" background hide-on-single-page
                        :layout="isMobilePagination ? 'prev, pager, next' : 'prev, pager, next, jumper'"
                        :pager-count="isMobilePagination ? 5 : 7"
                        :current-page="page" :page-size="20" :total="total" @current-change="paginate" />
                </template>
            </section>
        </section>
    </ListLayout>
</template>

<script>
import { Calendar, Document, Folder, Link, Monitor, User } from "@element-plus/icons-vue";
import ListLayout from "@/layouts/ListLayout.vue";
import responsivePagination from "@/mixins/responsive-pagination";
import { getArchiveList } from "@/service/legacy";
import { sites, kinds, siteKinds, historicalLink, archiveDate } from "./archive";

export default {
    name: "ArchiveList",
    components: { Calendar, Document, Folder, Link, ListLayout, Monitor, User },
    mixins: [responsivePagination],
    data() {
        return { sites, kinds, site: "", draft: "", selected: "", rows: [], total: 0, loading: true, error: false, sequence: 0 };
    },
    computed: {
        availableKinds() { return this.site ? siteKinds[this.site] : Object.keys(kinds); },
        page() {
            const page = Number(this.$route.query.page);
            return Number.isInteger(page) && page > 0 && page <= 100000 ? page : 1;
        },
    },
    watch: { "$route.fullPath": { immediate: true, handler: "load" } },
    beforeUnmount() { this.sequence++; },
    methods: {
        historicalLink, archiveDate,
        rowKey(row) { return row.portal_aid ? "headline-" + row.portal_aid : [row.site, row.kind, row.source_id].join("-"); },
        destination(row) {
            const site = row.site || row.target_site;
            if (!site) return null;
            return { name: "archive-document", params: { site, kind: row.kind || row.target_kind, id: row.source_id || row.target_id },
                query: this.$route.query };
        },
        changeSite() {
            if (!this.availableKinds.includes(this.selected)) this.selected = "";
            this.filter();
        },
        filter() {
            const query = {};
            if (this.site) query.site = this.site;
            if (this.draft.trim()) query.q = this.draft.trim();
            if (this.selected) query.type = this.selected;
            this.$router.push({ name: "archive", query });
        },
        paginate(page) { this.$router.push({ name: "archive", query: { ...this.$route.query, page } }); },
        async load() {
            const seq = ++this.sequence;
            if (this.$route.name !== "archive") return;
            const { q, type, site } = this.$route.query;
            this.site = Object.keys(sites).includes(site) ? site : "";
            this.draft = typeof q === "string" ? q.slice(0, 100) : "";
            this.selected = this.availableKinds.includes(type) ? type : "";
            this.loading = true;
            this.error = false;
            try {
                const { data } = await getArchiveList({ site: this.site || undefined, keyword: this.draft, kind: this.selected || undefined, page: this.page });
                if (seq !== this.sequence) return;
                this.rows = data.data.list;
                this.total = data.data.total;
                const last = Math.max(1, data.data.pages);
                if (this.page > last) this.$router.replace({ name: "archive", query: { ...this.$route.query, page: last } });
            } catch { if (seq === this.sequence) this.error = true; }
            finally { if (seq === this.sequence) this.loading = false; }
        },
    },
};
</script>
<style lang="less" src="./archive.less"></style>
