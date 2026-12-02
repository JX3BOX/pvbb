export const sites = { yylmacro: "剑网3超级宏官网", jx3pve: "剑网3PVE站" };
export const kinds = {
    macro: "宏作品", page: "教程与页面", post: "公告", thread: "论坛主题", article: "门户文章",
    blog: "个人日志", topic: "专题", video: "视频", exam: "试卷", faq: "站点帮助", headline: "旧站头条",
};
export const siteKinds = {
    yylmacro: ["macro", "page", "post"],
    jx3pve: ["thread", "article", "blog", "topic", "video", "exam", "faq", "headline"],
};

export function historicalLink(value) {
    if (typeof value !== "string" || !/^https?:\/\//i.test(value) || /[\s*]/.test(value)) return "";
    try {
        const url = new URL(value);
        return url.username || url.password ? "" : url.href;
    } catch {
        return "";
    }
}

export function archiveDate(value) {
    if (!value) return "";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "";
    return date.toLocaleDateString("sv-SE", { timeZone: "Asia/Shanghai" });
}
