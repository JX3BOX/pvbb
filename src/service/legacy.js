import { $cms } from "@jx3box/jx3box-common/js/api";

export function getArchiveList(params) {
    if (params.kind === "headline") {
        return $cms({ mute: true }).get("/api/cms/legacy/jx3pve/headlines", { params: { keyword: params.keyword, page: params.page } });
    }
    return $cms({ mute: true }).get("/api/cms/legacy/documents", { params });
}

export function getArchiveDocument(site, kind, id) {
    return $cms({ mute: true }).get(`/api/cms/legacy/${site}/documents/${encodeURIComponent(kind)}/${encodeURIComponent(id)}`);
}

export function getArchiveReplies(site, kind, id, page) {
    return $cms({ mute: true }).get(`/api/cms/legacy/${site}/documents/${encodeURIComponent(kind)}/${encodeURIComponent(id)}/replies`, { params: { page } });
}
