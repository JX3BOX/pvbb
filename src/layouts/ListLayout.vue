<template>
    <CommonHeader :key="$route.path"></CommonHeader>
    <Breadcrumb
        :key="$route.path"
        name="竹林茶馆"
        slug="bbs"
        :publishEnable="false"
        :topicEnable="false"
        :adminEnable="false"
        :feedbackEnable="true"
        :crumbEnable="true"
    >
        <template #logo>
            <img svg-inline :src="logo" />
        </template>
        <Info />
        <template #op-append>
            <publish-gate v-if="$route.name !== 'joke' && !$route.meta.archive" />
        </template>
    </Breadcrumb>
    <LeftSidebar>
        <Nav />
    </LeftSidebar>
    <Main
        :withoutRight="false"
        :class="{
            'is-compact-content-page': $route.meta.archive || ['joke', 'emotion', 'collection', 'namespace'].includes($route.name),
        }"
    >
        <div class="m-main">
            <slot></slot>
        </div>
        <RightSidebar class="m-bbs-right-side" :show-toggle="true">
            <Side class="m-extend" />
        </RightSidebar>
        <Footer></Footer>
    </Main>
</template>

<script>
import Info from "@/components/Info.vue";
import Nav from "@/components/nav/Nav.vue";
import Side from "@/components/bbs/list_side.vue";
import publishGate from "@/components/common/PublishGate.vue";
import { getAppIcon } from "@jx3box/jx3box-common/js/utils";
import { __cdn } from "@/utils/config";
export default {
    name: "ListLayout",
    props: [],
    data: function () {
        return {
            logo: __cdn + "logo/logo-light/community.svg",
        };
    },
    computed: {
        slug: function () {
            return this.$route.name;
        },
    },
    methods: {
        getAppIcon,
    },
    components: {
        Nav,
        "publish-gate": publishGate,
        Info,
        Side,
    },
    // created: function () {
    //     const regex = /\/bbs\/?#\/?(\w+?)\/(\d+)/
    //     location.pathname.match(regex) && (location.href = location.pathname.replace(regex, '/$1/$2'))
    // },
};
</script>

<style lang="less">
@media screen and (max-width: @phone) {
    .c-main.is-compact-content-page {
        padding: 0 20px;

        .m-main {
            padding-left: 0;
            padding-right: 0;
        }
    }
}

.m-bbs-right-side {
    //&.c-sidebar-right.is-close {
    //transform: translateX(0) !important;
    //}
    .c-sidebar-right-inner {
        background: #fff;
    }
}
</style>
