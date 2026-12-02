# 旧站逐表盘点

行数来自本地迁移快照的逐表 COUNT(*)。字段栏列出前六个字段供定位。使用表示参与生成归档或校验可见性，校对表示用于补缺，备查表示留在旧库供后续专题核对。


## yylmacro

| 原表 | 行数 | 结论 | 依据 | 字段示例 |
|---|---:|---|---|---|
| `c_hot` | 98,911 | 忽略 | 备份、热度或辅助索引，缺少可独立归档的作品正文。 | _id、tid、_time、hot |
| `postmeta_bak` | 0 | 忽略 | 快照中为 0 行。 | meta_id、post_id、meta_key、meta_value |
| `wp_commentmeta` | 2 | 忽略 | 本库仅有 5 条 trackback 和 2 条 spam，其元数据随之排除。 | meta_id、comment_id、meta_key、meta_value |
| `wp_comments` | 7 | 忽略 | 本库仅有 5 条 trackback 和 2 条 spam，其元数据随之排除。 | comment_ID、comment_post_ID、comment_author、comment_author_email、comment_author_url、comment_author_IP |
| `wp_download_log` | 4 | 忽略 | 访问、交易、互动或运行记录，不作为作品内容。 | ID、type、user_id、user_ip、user_agent、download_id |
| `wp_downloads` | 0 | 忽略 | 快照中为 0 行。 | file_id、file、file_name、file_des、file_size、file_category |
| `wp_facileforms_compmenus` | 0 | 忽略 | 快照中为 0 行。 | id、package、parent、ordering、published、img |
| `wp_facileforms_config` | 44 | 忽略 | 旧站配置、插件、展示模板或缓存。 | id、value |
| `wp_facileforms_elements` | 8 | 忽略 | 旧站配置、插件、展示模板或缓存。 | id、form、page、ordering、published、name |
| `wp_facileforms_forms` | 2 | 忽略 | 旧站配置、插件、展示模板或缓存。 | id、alt_mailfrom、alt_fromname、mb_alt_mailfrom、mb_alt_fromname、mailchimp_email_field |
| `wp_facileforms_integrator_criteria_fixed` | 0 | 忽略 | 快照中为 0 行。 | id、rule_id、reference_column、operator、fixed_value、andor |
| `wp_facileforms_integrator_criteria_form` | 0 | 忽略 | 快照中为 0 行。 | id、rule_id、reference_column、operator、element_id、andor |
| `wp_facileforms_integrator_criteria_joomla` | 0 | 忽略 | 快照中为 0 行。 | id、rule_id、reference_column、operator、joomla_object、andor |
| `wp_facileforms_integrator_items` | 0 | 忽略 | 快照中为 0 行。 | id、rule_id、element_id、reference_column、code、published |
| `wp_facileforms_integrator_rules` | 0 | 忽略 | 快照中为 0 行。 | id、name、form_id、reference_table、type、published |
| `wp_facileforms_packages` | 2 | 忽略 | 旧站配置、插件、展示模板或缓存。 | id、name、version、created、title、author |
| `wp_facileforms_pieces` | 29 | 忽略 | 旧站配置、插件、展示模板或缓存。 | id、published、package、name、title、description |
| `wp_facileforms_records` | 0 | 忽略 | 快照中为 0 行。 | id、submitted、form、title、name、ip |
| `wp_facileforms_scripts` | 43 | 忽略 | 旧站配置、插件、展示模板或缓存。 | id、published、package、name、title、description |
| `wp_facileforms_subrecords` | 0 | 忽略 | 快照中为 0 行。 | id、record、element、title、name、type |
| `wp_fm_data_5` | 60 | 备查 | 表单投稿原始记录，含用户及 IP 等信息，未直接作为公开文章。 | timestamp、user、user_ip、post_id、parent_post_id、unique_id |
| `wp_fm_forms` | 2 | 忽略 | 旧站配置、插件、展示模板或缓存。 | ID、title、submitted_msg、submit_btn_text、required_msg、data_table |
| `wp_fm_items` | 8 | 忽略 | 旧站配置、插件、展示模板或缓存。 | ID、index、unique_name、type、extra、nickname |
| `wp_fm_settings` | 24 | 忽略 | 旧站配置、插件、展示模板或缓存。 | setting_name、setting_value |
| `wp_fm_templates` | 3 | 忽略 | 旧站配置、插件、展示模板或缓存。 | title、filename、content、status、modified |
| `wp_gdsr_data_article` | 16 | 忽略 | 按表结构核查为旧站业务辅助数据，本批未发现需要单独归档的作品正文。 | post_id、rules_articles、rules_comments、moderate_articles、moderate_comments、recc_rules_articles |
| `wp_gdsr_data_category` | 0 | 忽略 | 快照中为 0 行。 | category_id、rules_articles、rules_comments、moderate_articles、moderate_comments、recc_rules_articles |
| `wp_gdsr_data_comment` | 0 | 忽略 | 快照中为 0 行。 | comment_id、post_id、is_locked、user_voters、user_votes、visitor_voters |
| `wp_gdsr_ips` | 0 | 忽略 | 快照中为 0 行。 | id、status、mode、ip |
| `wp_gdsr_moderate` | 0 | 忽略 | 快照中为 0 行。 | record_id、id、vote_type、multi_id、user_id、vote |
| `wp_gdsr_multis` | 0 | 忽略 | 快照中为 0 行。 | multi_id、name、description、stars、object、weight |
| `wp_gdsr_multis_data` | 0 | 忽略 | 快照中为 0 行。 | id、post_id、multi_id、average_rating_users、average_rating_visitors、total_votes_users |
| `wp_gdsr_multis_trend` | 0 | 忽略 | 快照中为 0 行。 | id、post_id、multi_id、vote_date、average_rating_users、average_rating_visitors |
| `wp_gdsr_multis_values` | 0 | 忽略 | 快照中为 0 行。 | id、source、item_id、user_voters、user_votes、visitor_voters |
| `wp_gdsr_templates` | 44 | 忽略 | 旧站配置、插件、展示模板或缓存。 | template_id、section、name、description、elements、dependencies |
| `wp_gdsr_votes_log` | 3 | 忽略 | 访问、交易、互动或运行记录，不作为作品内容。 | record_id、id、vote_type、multi_id、user_id、vote |
| `wp_gdsr_votes_trend` | 3 | 忽略 | 访问、交易、互动或运行记录，不作为作品内容。 | id、vote_type、user_voters、user_votes、visitor_voters、visitor_votes |
| `wp_links` | 0 | 忽略 | 快照中为 0 行。 | link_id、link_url、link_name、link_image、link_target、link_description |
| `wp_mf_custom_field_options` | 0 | 忽略 | 快照中为 0 行。 | custom_field_id、options、default_option |
| `wp_mf_custom_field_properties` | 0 | 忽略 | 快照中为 0 行。 | custom_field_id、properties |
| `wp_mf_module_groups` | 0 | 忽略 | 快照中为 0 行。 | id、panel_id、name、duplicate、expanded、at_right |
| `wp_mf_panel_category` | 0 | 忽略 | 快照中为 0 行。 | panel_id、cat_id |
| `wp_mf_panel_custom_field` | 0 | 忽略 | 快照中为 0 行。 | id、group_id、name、description、display_order、display_name |
| `wp_mf_panel_standard_field` | 0 | 忽略 | 快照中为 0 行。 | panel_id、standard_field_id |
| `wp_mf_post_meta` | 0 | 忽略 | 快照中为 0 行。 | id、group_count、field_count、post_id、field_name、order_id |
| `wp_mf_posttypes_taxonomies` | 0 | 忽略 | 快照中为 0 行。 | id、type、name、description、settings |
| `wp_mf_write_panels` | 0 | 忽略 | 快照中为 0 行。 | id、name、single、description、display_order、capability_name |
| `wp_options` | 39,672 | 备查 | 含运行配置、会话及小工具。专题复原可单独挑选公开组件。 | option_id、option_name、option_value、autoload |
| `wp_podsrel` | 0 | 忽略 | 快照中为 0 行。 | id、pod_id、field_id、item_id、related_pod_id、related_field_id |
| `wp_post_views_history` | 99 | 忽略 | 访问、交易、互动或运行记录，不作为作品内容。 | year_id、post_id、view_type、output_type、post_views_today、post_views_week |
| `wp_post_views_realtime` | 258 | 忽略 | 访问、交易、互动或运行记录，不作为作品内容。 | post_id、view_type、output_type、post_views_today、post_views_week、post_views_month |
| `wp_post_views_summary` | 12 | 忽略 | 访问、交易、互动或运行记录，不作为作品内容。 | summary_type、year_id、post_views_today、post_views_week、post_views_month、post_views_halfyear |
| `wp_postmeta` | 440,253 | 使用 | 从现行作品提取玩法、插件和媒体字段，跳过修订版与 ACF 内部键。 | meta_id、post_id、meta_key、meta_value |
| `wp_postmetabak` | 167,780 | 使用 | 仅关联现行公开作品，为缺失的白名单字段补历史值，单独标记备份。 | meta_id、post_id、meta_key、meta_value |
| `wp_posts` | 23,118 | 使用 | 正式文章、教程页、自定义宏和媒体的共同来源。按类型、发布状态及密码筛选。 | ID、post_author、post_date、post_date_gmt、post_content、post_title |
| `wp_stb_styles` | 7 | 忽略 | 旧站配置、插件、展示模板或缓存。 | slug、caption、js_style、css_style、stype、trash |
| `wp_term_relationships` | 2,339 | 使用 | 关联原作品的文章分类与标签。 | object_id、term_taxonomy_id、term_order |
| `wp_term_taxonomy` | 397 | 使用 | 关联原作品的文章分类与标签。 | term_taxonomy_id、term_id、taxonomy、description、parent、count |
| `wp_termmeta` | 0 | 忽略 | 快照中为 0 行。 | meta_id、term_id、meta_key、meta_value |
| `wp_terms` | 397 | 使用 | 关联原作品的文章分类与标签。 | term_id、name、slug、term_group、term_order |
| `wp_usermeta` | 43,599 | 忽略 | 账号、授权、运营或用户关系数据。 | umeta_id、user_id、meta_key、meta_value |
| `wp_users` | 3,304 | 使用 | 仅取已收录作者的公开展示名。 | ID、user_login、user_pass、user_nicename、user_email、user_url |
| `y_index` | 1 | 忽略 | 备份、热度或辅助索引，缺少可独立归档的作品正文。 | pid、a、b、aa |

## jx3pve

| 原表 | 行数 | 结论 | 依据 | 字段示例 |
|---|---:|---|---|---|
| `pre_aljbd_goods` | 0 | 忽略 | 快照中为 0 行。 | id、bid、uid、name、price1、price2 |
| `pre_aljwsq_advanced_column` | 0 | 忽略 | 快照中为 0 行。 | id、fid、columnsort、displayorder、columnname、columntitle |
| `pre_aljwsq_advanced_columndata` | 0 | 忽略 | 快照中为 0 行。 | id、openid、uid、username、fid、value |
| `pre_aljwsq_autoreply` | 10 | 忽略 | 账号、授权、运营或用户关系数据。 | id、upid、msgtype、mykeyword、bindkeyword、title |
| `pre_aljwsq_autoreply_advanced` | 0 | 忽略 | 快照中为 0 行。 | id、upid、msgtype、mykeyword、bindkeyword、title |
| `pre_aljwsq_c` | 9 | 忽略 | 账号、授权、运营或用户关系数据。 | id、upid、type、name、keyurl、dateline |
| `pre_aljwsq_citylist` | 8,763 | 忽略 | 账号、授权、运营或用户关系数据。 | d1、d2、d3、d4 |
| `pre_aljwsq_ggk_log` | 250 | 忽略 | 账号、授权、运营或用户关系数据。 | id、uid、username、dateline、rid、reward |
| `pre_aljwsq_ggk_user` | 252 | 忽略 | 账号、授权、运营或用户关系数据。 | uid、username、name、tel、nickname、anum |
| `pre_aljwsq_index` | 5 | 忽略 | 账号、授权、运营或用户关系数据。 | id、upid、type、name、keyurl、dateline |
| `pre_aljwsq_keywordlog` | 170,766 | 忽略 | 账号、授权、运营或用户关系数据。 | id、keyword、openid、nickname、dateline |
| `pre_aljwsq_menu` | 5 | 忽略 | 账号、授权、运营或用户关系数据。 | id、upid、type、name、keyurl、dateline |
| `pre_aljwsq_mes` | 9 | 忽略 | 账号、授权、运营或用户关系数据。 | id、upid、openid、nickname、info、dateline |
| `pre_aljwsq_qrcode` | 0 | 忽略 | 快照中为 0 行。 | id、aid、tid、fid、url、qrcode |
| `pre_aljwsq_user` | 67,394 | 忽略 | 账号、授权、运营或用户关系数据。 | openid、username、nickname、latitude、longitude、bindtime |
| `pre_aljwsq_voice` | 75 | 忽略 | 账号、授权、运营或用户关系数据。 | id、mykeyword、toUser、fromUser、CreateTime、MsgType |
| `pre_aljwsq_wxqrcode` | 0 | 忽略 | 快照中为 0 行。 | id、ticket、type、qrcode、mykeyword、num |
| `pre_aljwsq_wxqrcode_record` | 2 | 忽略 | 账号、授权、运营或用户关系数据。 | id、openid、scene_id、dateline |
| `pre_baidusubmit_setting` | 11 | 忽略 | 旧站配置、插件、展示模板或缓存。 | skey、svalue、stime |
| `pre_baidusubmit_sitemap` | 69 | 忽略 | 旧站配置、插件、展示模板或缓存。 | sid、url、type、create_time、start、end |
| `pre_baidusubmit_urlstat` | 8 | 忽略 | 旧站配置、插件、展示模板或缓存。 | id、ctime、urlnum、urlcount |
| `pre_bobo_window` | 16,761 | 忽略 | 按表结构核查为旧站业务辅助数据，本批未发现需要单独归档的作品正文。 | ip、showtime |
| `pre_cloudid` | 3 | 忽略 | 按表结构核查为旧站业务辅助数据，本批未发现需要单独归档的作品正文。 | nid、uid、currentid、newid、status |
| `pre_common_admincp_cmenu` | 46 | 忽略 | 账号、授权、运营或用户关系数据。 | id、title、url、sort、displayorder、clicks |
| `pre_common_admincp_group` | 8 | 忽略 | 账号、授权、运营或用户关系数据。 | cpgroupid、cpgroupname |
| `pre_common_admincp_member` | 3 | 忽略 | 账号、授权、运营或用户关系数据。 | uid、cpgroupid、customperm |
| `pre_common_admincp_perm` | 97 | 忽略 | 账号、授权、运营或用户关系数据。 | cpgroupid、perm |
| `pre_common_admincp_session` | 1 | 忽略 | 账号、授权、运营或用户关系数据。 | uid、adminid、panel、ip、dateline、errorcount |
| `pre_common_admingroup` | 7 | 忽略 | 账号、授权、运营或用户关系数据。 | admingid、alloweditpost、alloweditpoll、allowstickthread、allowmodpost、allowdelpost |
| `pre_common_adminnote` | 0 | 忽略 | 快照中为 0 行。 | id、admin、access、adminid、dateline、expiration |
| `pre_common_advertisement` | 11 | 忽略 | 旧站运营活动、道具或商业数据。 | advid、available、type、displayorder、title、targets |
| `pre_common_advertisement_custom` | 5 | 忽略 | 旧站运营活动、道具或商业数据。 | id、name |
| `pre_common_banned` | 0 | 忽略 | 快照中为 0 行。 | id、ip1、ip2、ip3、ip4、admin |
| `pre_common_block` | 1,153 | 使用 | 按公开专题布局的模块顺序提取攻略、视频或已收录的内容索引。 | bid、blockclass、blocktype、name、title、classname |
| `pre_common_block_copy1` | 1,153 | 备查 | 历史模块副本，可用于恢复已下线专题。 | bid、blockclass、blocktype、name、title、classname |
| `pre_common_block_favorite` | 23 | 忽略 | 旧站配置、插件、展示模板或缓存。 | favid、uid、bid、dateline |
| `pre_common_block_item` | 3,318 | 使用 | 按公开专题布局的模块顺序提取攻略、视频或已收录的内容索引。 | itemid、bid、id、idtype、itemtype、title |
| `pre_common_block_item_copy2` | 3,318 | 备查 | 旧模块条目副本，可用于对照编辑历史。 | itemid、bid、id、idtype、itemtype、title |
| `pre_common_block_item_data` | 36 | 备查 | 编辑推荐候选，未直接当作已发布稿件。 | dataid、bid、id、idtype、itemtype、title |
| `pre_common_block_permission` | 426 | 忽略 | 账号、授权、运营或用户关系数据。 | bid、uid、allowmanage、allowrecommend、needverify、inheritedtplname |
| `pre_common_block_pic` | 96 | 忽略 | 旧站配置、插件、展示模板或缓存。 | picid、bid、itemid、pic、picflag、type |
| `pre_common_block_style` | 130 | 忽略 | 旧站配置、插件、展示模板或缓存。 | styleid、blockclass、name、template、hash、getpic |
| `pre_common_block_xml` | 0 | 忽略 | 快照中为 0 行。 | id、name、version、url、clientid、key |
| `pre_common_cache` | 47 | 忽略 | 旧站配置、插件、展示模板或缓存。 | cachekey、cachevalue、dateline |
| `pre_common_card` | 1 | 忽略 | 旧站运营活动、道具或商业数据。 | id、typeid、maketype、makeruid、price、extcreditskey |
| `pre_common_card_log` | 2 | 忽略 | 访问、交易、互动或运行记录，不作为作品内容。 | id、uid、username、cardrule、info、dateline |
| `pre_common_card_type` | 1 | 忽略 | 旧站运营活动、道具或商业数据。 | id、typename |
| `pre_common_connect_guest` | 121,624 | 忽略 | 账号、授权、运营或用户关系数据。 | conopenid、conuin、conuinsecret、conqqnick、conuintoken |
| `pre_common_credit_log` | 43,496 | 忽略 | 访问、交易、互动或运行记录，不作为作品内容。 | logid、uid、operation、relatedid、dateline、extcredits1 |
| `pre_common_credit_log_field` | 56,956 | 忽略 | 访问、交易、互动或运行记录，不作为作品内容。 | logid、title、text |
| `pre_common_credit_rule` | 33 | 忽略 | 访问、交易、互动或运行记录，不作为作品内容。 | rid、rulename、action、cycletype、cycletime、rewardnum |
| `pre_common_credit_rule_log` | 800,435 | 忽略 | 访问、交易、互动或运行记录，不作为作品内容。 | clid、uid、rid、fid、total、cyclenum |
| `pre_common_credit_rule_log_field` | 3,193 | 忽略 | 访问、交易、互动或运行记录，不作为作品内容。 | clid、uid、info、user、app |
| `pre_common_cron` | 21 | 忽略 | 旧站配置、插件、展示模板或缓存。 | cronid、available、type、name、filename、lastrun |
| `pre_common_devicetoken` | 0 | 忽略 | 快照中为 0 行。 | uid、token |
| `pre_common_district` | 45,051 | 忽略 | 旧站配置、插件、展示模板或缓存。 | id、name、level、usetype、upid、displayorder |
| `pre_common_diy_data` | 107 | 使用 | 按公开专题布局的模块顺序提取攻略、视频或已收录的内容索引。 | targettplname、tpldirectory、primaltplname、diycontent、name、uid |
| `pre_common_domain` | 1 | 忽略 | 旧站配置、插件、展示模板或缓存。 | domain、domainroot、id、idtype |
| `pre_common_failedip` | 5 | 忽略 | 账号、授权、运营或用户关系数据。 | ip、lastupdate、count |
| `pre_common_failedlogin` | 0 | 忽略 | 快照中为 0 行。 | ip、username、count、lastupdate |
| `pre_common_friendlink` | 11 | 备查 | 历史友情链接，适合站史专题。 | id、displayorder、name、url、description、logo |
| `pre_common_grouppm` | 168 | 忽略 | 按表结构核查为旧站业务辅助数据，本批未发现需要单独归档的作品正文。 | id、authorid、author、dateline、message、numbers |
| `pre_common_invite` | 202,361 | 忽略 | 账号、授权、运营或用户关系数据。 | id、uid、code、fuid、fusername、type |
| `pre_common_magic` | 25 | 忽略 | 旧站运营活动、道具或商业数据。 | magicid、available、name、identifier、description、displayorder |
| `pre_common_magiclog` | 46,298 | 忽略 | 访问、交易、互动或运行记录，不作为作品内容。 | uid、magicid、action、dateline、amount、credit |
| `pre_common_mailcron` | 0 | 忽略 | 快照中为 0 行。 | cid、touid、email、sendtime |
| `pre_common_mailqueue` | 2 | 忽略 | 账号、授权、运营或用户关系数据。 | qid、cid、subject、message、dateline |
| `pre_common_member` | 189,479 | 忽略 | 账号、授权、运营或用户关系数据。 | uid、email、username、password、status、emailstatus |
| `pre_common_member_action_log` | 0 | 忽略 | 快照中为 0 行。 | id、uid、action、dateline |
| `pre_common_member_archive` | 99,695 | 忽略 | 账号、授权、运营或用户关系数据。 | uid、email、username、password、status、emailstatus |
| `pre_common_member_connect` | 159,164 | 忽略 | 账号、授权、运营或用户关系数据。 | uid、conuin、conuinsecret、conopenid、conisfeed、conispublishfeed |
| `pre_common_member_count` | 189,481 | 忽略 | 账号、授权、运营或用户关系数据。 | uid、extcredits1、extcredits2、extcredits3、extcredits4、extcredits5 |
| `pre_common_member_count_archive` | 99,696 | 忽略 | 账号、授权、运营或用户关系数据。 | uid、extcredits1、extcredits2、extcredits3、extcredits4、extcredits5 |
| `pre_common_member_crime` | 416 | 忽略 | 账号、授权、运营或用户关系数据。 | cid、uid、operatorid、operator、action、reason |
| `pre_common_member_field_forum` | 189,316 | 忽略 | 账号、授权、运营或用户关系数据。 | uid、publishfeed、customshow、customstatus、medals、sightml |
| `pre_common_member_field_forum_archive` | 99,696 | 忽略 | 账号、授权、运营或用户关系数据。 | uid、publishfeed、customshow、customstatus、medals、sightml |
| `pre_common_member_field_home` | 189,316 | 忽略 | 账号、授权、运营或用户关系数据。 | uid、videophoto、spacename、spacedescription、domain、addsize |
| `pre_common_member_field_home_archive` | 99,696 | 忽略 | 账号、授权、运营或用户关系数据。 | uid、videophoto、spacename、spacedescription、domain、addsize |
| `pre_common_member_forum_buylog` | 1 | 忽略 | 账号、授权、运营或用户关系数据。 | uid、fid、credits |
| `pre_common_member_grouppm` | 98,570 | 忽略 | 账号、授权、运营或用户关系数据。 | uid、gpmid、status、dateline |
| `pre_common_member_log` | 18 | 忽略 | 账号、授权、运营或用户关系数据。 | uid、action、dateline |
| `pre_common_member_magic` | 18,221 | 忽略 | 账号、授权、运营或用户关系数据。 | uid、magicid、num |
| `pre_common_member_medal` | 2,208 | 忽略 | 账号、授权、运营或用户关系数据。 | uid、medalid |
| `pre_common_member_newprompt` | 200,362 | 忽略 | 账号、授权、运营或用户关系数据。 | uid、data |
| `pre_common_member_profile` | 189,316 | 忽略 | 账号、授权、运营或用户关系数据。 | uid、realname、gender、birthyear、birthmonth、birthday |
| `pre_common_member_profile_archive` | 99,696 | 忽略 | 账号、授权、运营或用户关系数据。 | uid、realname、gender、birthyear、birthmonth、birthday |
| `pre_common_member_profile_setting` | 51 | 忽略 | 账号、授权、运营或用户关系数据。 | fieldid、available、invisible、needverify、title、description |
| `pre_common_member_security` | 0 | 忽略 | 快照中为 0 行。 | securityid、uid、username、fieldid、oldvalue、newvalue |
| `pre_common_member_secwhite` | 439 | 忽略 | 账号、授权、运营或用户关系数据。 | uid、dateline |
| `pre_common_member_stat_field` | 0 | 忽略 | 快照中为 0 行。 | optionid、fieldid、fieldvalue、hash、users、updatetime |
| `pre_common_member_status` | 189,316 | 忽略 | 账号、授权、运营或用户关系数据。 | uid、regip、lastip、port、lastvisit、lastactivity |
| `pre_common_member_status_archive` | 99,696 | 忽略 | 账号、授权、运营或用户关系数据。 | uid、regip、lastip、port、lastvisit、lastactivity |
| `pre_common_member_validate` | 0 | 忽略 | 快照中为 0 行。 | uid、submitdate、moddate、admin、submittimes、status |
| `pre_common_member_verify` | 2,359 | 忽略 | 账号、授权、运营或用户关系数据。 | uid、verify1、verify2、verify3、verify4、verify5 |
| `pre_common_member_verify_info` | 647 | 忽略 | 账号、授权、运营或用户关系数据。 | vid、uid、username、verifytype、flag、field |
| `pre_common_member_wechat` | 0 | 忽略 | 快照中为 0 行。 | uid、openid、status、isregister |
| `pre_common_member_wechatmp` | 9,813 | 忽略 | 账号、授权、运营或用户关系数据。 | uid、openid、status |
| `pre_common_myapp` | 28 | 忽略 | 按表结构核查为旧站业务辅助数据，本批未发现需要单独归档的作品正文。 | appid、appname、narrow、flag、version、userpanelarea |
| `pre_common_myinvite` | 0 | 忽略 | 快照中为 0 行。 | id、typename、appid、type、fromuid、touid |
| `pre_common_mytask` | 14,282 | 忽略 | 按表结构核查为旧站业务辅助数据，本批未发现需要单独归档的作品正文。 | uid、username、taskid、status、csc、dateline |
| `pre_common_nav` | 65 | 备查 | 历史栏目导航，可辅助考证旧站结构。 | id、parentid、name、title、url、identifier |
| `pre_common_onlinetime` | 167,829 | 忽略 | 按表结构核查为旧站业务辅助数据，本批未发现需要单独归档的作品正文。 | uid、thismonth、total、lastupdate |
| `pre_common_optimizer` | 36 | 忽略 | 旧站配置、插件、展示模板或缓存。 | k、v |
| `pre_common_patch` | 0 | 忽略 | 快照中为 0 行。 | serial、rule、note、status、dateline |
| `pre_common_plugin` | 26 | 忽略 | 按表结构核查为旧站业务辅助数据，本批未发现需要单独归档的作品正文。 | pluginid、available、adminid、name、identifier、description |
| `pre_common_plugin_aliyunrec` | 1 | 忽略 | 按表结构核查为旧站业务辅助数据，本批未发现需要单独归档的作品正文。 | cnzz_id、cnzz_username、cnzz_password、cnzz_info |
| `pre_common_plugin_luckypost` | 2,673 | 忽略 | 旧站运营活动、道具或商业数据。 | lid、uid、anonymous、tid、pid、extcredit |
| `pre_common_plugin_luckypost_collection` | 0 | 忽略 | 快照中为 0 行。 | cid、groups、character、totalnum、completenum、numpremember |
| `pre_common_plugin_luckypost_collectionlog` | 0 | 忽略 | 快照中为 0 行。 | cid、uid、collection、status、completenum |
| `pre_common_plugin_luckypostlog` | 2,489 | 忽略 | 访问、交易、互动或运行记录，不作为作品内容。 | uid、goodtimes、badtimes |
| `pre_common_pluginvar` | 132 | 忽略 | 旧站配置、插件、展示模板或缓存。 | pluginvarid、pluginid、displayorder、title、description、variable |
| `pre_common_process` | 0 | 忽略 | 快照中为 0 行。 | processid、expiry、extra |
| `pre_common_regip` | 1 | 忽略 | 账号、授权、运营或用户关系数据。 | ip、dateline、count |
| `pre_common_relatedlink` | 0 | 忽略 | 快照中为 0 行。 | id、name、url、extent |
| `pre_common_remote_port` | 0 | 忽略 | 快照中为 0 行。 | id、idtype、useip、port |
| `pre_common_report` | 1,009 | 忽略 | 旧站管理与审核工作数据。 | id、urlkey、url、message、uid、username |
| `pre_common_searchindex` | 0 | 忽略 | 快照中为 0 行。 | searchid、srchmod、keywords、searchstring、useip、uid |
| `pre_common_seccheck` | 0 | 忽略 | 快照中为 0 行。 | ssid、dateline、code、succeed、verified |
| `pre_common_secquestion` | 1 | 忽略 | 账号、授权、运营或用户关系数据。 | id、type、question、answer |
| `pre_common_session` | 1 | 忽略 | 账号、授权、运营或用户关系数据。 | sid、ip1、ip2、ip3、ip4、uid |
| `pre_common_setting` | 485 | 忽略 | 旧站配置、插件、展示模板或缓存。 | skey、svalue |
| `pre_common_smiley` | 585 | 备查 | 表情图字典，精确还原旧帖外观时可查。 | id、typeid、displayorder、type、code、url |
| `pre_common_sphinxcounter` | 0 | 忽略 | 快照中为 0 行。 | indexid、maxid |
| `pre_common_stat` | 1,165 | 忽略 | 访问、交易、互动或运行记录，不作为作品内容。 | daytime、login、mobilelogin、connectlogin、register、invite |
| `pre_common_statuser` | 1 | 忽略 | 账号、授权、运营或用户关系数据。 | uid、daytime、type |
| `pre_common_style` | 14 | 忽略 | 旧站配置、插件、展示模板或缓存。 | styleid、name、available、templateid、extstyle |
| `pre_common_stylevar` | 1,305 | 忽略 | 旧站配置、插件、展示模板或缓存。 | stylevarid、styleid、variable、substitute |
| `pre_common_syscache` | 300 | 忽略 | 旧站配置、插件、展示模板或缓存。 | cname、ctype、dateline、data |
| `pre_common_tag` | 1,303 | 使用 | 关联已收录主题的分类或标签。 | tagid、tagname、status |
| `pre_common_tagitem` | 5,069 | 使用 | 关联已收录主题的分类或标签。 | tagid、itemid、idtype |
| `pre_common_task` | 41 | 忽略 | 按表结构核查为旧站业务辅助数据，本批未发现需要单独归档的作品正文。 | taskid、relatedtaskid、available、name、description、icon |
| `pre_common_taskvar` | 155 | 忽略 | 按表结构核查为旧站业务辅助数据，本批未发现需要单独归档的作品正文。 | taskvarid、taskid、sort、name、description、variable |
| `pre_common_template` | 14 | 忽略 | 旧站配置、插件、展示模板或缓存。 | templateid、name、directory、copyright |
| `pre_common_template_block` | 1,731 | 忽略 | 旧站配置、插件、展示模板或缓存。 | targettplname、tpldirectory、bid |
| `pre_common_template_permission` | 9 | 忽略 | 账号、授权、运营或用户关系数据。 | targettplname、uid、allowmanage、allowrecommend、needverify、inheritedtplname |
| `pre_common_uin_black` | 0 | 忽略 | 快照中为 0 行。 | uin、uid、dateline |
| `pre_common_usergroup` | 24 | 忽略 | 账号、授权、运营或用户关系数据。 | groupid、radminid、type、system、grouptitle、creditshigher |
| `pre_common_usergroup_field` | 32 | 忽略 | 账号、授权、运营或用户关系数据。 | groupid、readaccess、allowpost、allowreply、allowpostpoll、allowpostreward |
| `pre_common_visit` | 36,342 | 忽略 | 访问、交易、互动或运行记录，不作为作品内容。 | ip、view |
| `pre_common_word` | 1,036 | 忽略 | 旧站配置、插件、展示模板或缓存。 | id、admin、type、find、replacement、extra |
| `pre_common_word_type` | 6 | 忽略 | 旧站配置、插件、展示模板或缓存。 | id、typename |
| `pre_connect_disktask` | 0 | 忽略 | 快照中为 0 行。 | taskid、aid、uid、openid、filename、verifycode |
| `pre_connect_feedlog` | 9 | 忽略 | 账号、授权、运营或用户关系数据。 | flid、tid、uid、publishtimes、lastpublished、dateline |
| `pre_connect_memberbindlog` | 185,612 | 忽略 | 账号、授权、运营或用户关系数据。 | mblid、uid、uin、type、dateline |
| `pre_connect_postfeedlog` | 72 | 忽略 | 账号、授权、运营或用户关系数据。 | flid、pid、uid、publishtimes、lastpublished、dateline |
| `pre_connect_tthreadlog` | 0 | 忽略 | 快照中为 0 行。 | twid、tid、conopenid、pagetime、lasttwid、nexttime |
| `pre_dsu_vip` | 3 | 忽略 | 按表结构核查为旧站业务辅助数据，本批未发现需要单独归档的作品正文。 | uid、jointime、exptime、year_pay、level、czz |
| `pre_dsu_vip_codes` | 0 | 忽略 | 快照中为 0 行。 | code、money、only_once、exptime |
| `pre_dxksst_n` | 0 | 忽略 | 快照中为 0 行。 | dateline |
| `pre_forum_access` | 1 | 忽略 | 账号、授权、运营或用户关系数据。 | uid、fid、allowview、allowpost、allowreply、allowgetattach |
| `pre_forum_activity` | 0 | 忽略 | 快照中为 0 行。 | tid、uid、aid、cost、starttimefrom、starttimeto |
| `pre_forum_activityapply` | 0 | 忽略 | 快照中为 0 行。 | applyid、tid、username、uid、message、verified |
| `pre_forum_announcement` | 0 | 忽略 | 快照中为 0 行。 | id、author、subject、type、displayorder、starttime |
| `pre_forum_attachment` | 22,077 | 使用 | 按附件索引、分表、主题及楼层匹配，限免费且无阅读权限要求的附件引用。 | aid、tid、pid、uid、tableid、downloads |
| `pre_forum_attachment_0` | 1,919 | 使用 | 按附件索引、分表、主题及楼层匹配，限免费且无阅读权限要求的附件引用。 | aid、tid、pid、uid、dateline、filename |
| `pre_forum_attachment_1` | 2,103 | 使用 | 按附件索引、分表、主题及楼层匹配，限免费且无阅读权限要求的附件引用。 | aid、tid、pid、uid、dateline、filename |
| `pre_forum_attachment_2` | 2,029 | 使用 | 按附件索引、分表、主题及楼层匹配，限免费且无阅读权限要求的附件引用。 | aid、tid、pid、uid、dateline、filename |
| `pre_forum_attachment_3` | 1,873 | 使用 | 按附件索引、分表、主题及楼层匹配，限免费且无阅读权限要求的附件引用。 | aid、tid、pid、uid、dateline、filename |
| `pre_forum_attachment_4` | 1,884 | 使用 | 按附件索引、分表、主题及楼层匹配，限免费且无阅读权限要求的附件引用。 | aid、tid、pid、uid、dateline、filename |
| `pre_forum_attachment_5` | 1,922 | 使用 | 按附件索引、分表、主题及楼层匹配，限免费且无阅读权限要求的附件引用。 | aid、tid、pid、uid、dateline、filename |
| `pre_forum_attachment_6` | 2,061 | 使用 | 按附件索引、分表、主题及楼层匹配，限免费且无阅读权限要求的附件引用。 | aid、tid、pid、uid、dateline、filename |
| `pre_forum_attachment_7` | 1,886 | 使用 | 按附件索引、分表、主题及楼层匹配，限免费且无阅读权限要求的附件引用。 | aid、tid、pid、uid、dateline、filename |
| `pre_forum_attachment_8` | 1,885 | 使用 | 按附件索引、分表、主题及楼层匹配，限免费且无阅读权限要求的附件引用。 | aid、tid、pid、uid、dateline、filename |
| `pre_forum_attachment_9` | 1,829 | 使用 | 按附件索引、分表、主题及楼层匹配，限免费且无阅读权限要求的附件引用。 | aid、tid、pid、uid、dateline、filename |
| `pre_forum_attachment_exif` | 0 | 忽略 | 快照中为 0 行。 | aid、exif |
| `pre_forum_attachment_unused` | 2,342 | 忽略 | 按表结构核查为旧站业务辅助数据，本批未发现需要单独归档的作品正文。 | aid、uid、dateline、filename、filesize、attachment |
| `pre_forum_attachtype` | 14 | 忽略 | 旧站配置、插件、展示模板或缓存。 | id、fid、extension、maxsize |
| `pre_forum_bbcode` | 8 | 备查 | 旧站自定义短码定义，可辅助复原原帖格式。 | id、available、tag、icon、replacement、example |
| `pre_forum_collection` | 0 | 忽略 | 快照中为 0 行。 | ctid、uid、username、name、dateline、follownum |
| `pre_forum_collectioncomment` | 0 | 忽略 | 快照中为 0 行。 | cid、ctid、uid、username、message、dateline |
| `pre_forum_collectionfollow` | 0 | 忽略 | 快照中为 0 行。 | uid、username、ctid、dateline、lastvisit |
| `pre_forum_collectioninvite` | 0 | 忽略 | 快照中为 0 行。 | ctid、uid、dateline |
| `pre_forum_collectionrelated` | 0 | 忽略 | 快照中为 0 行。 | tid、collection |
| `pre_forum_collectionteamworker` | 0 | 忽略 | 快照中为 0 行。 | ctid、uid、name、username、lastvisit |
| `pre_forum_collectionthread` | 0 | 忽略 | 快照中为 0 行。 | ctid、tid、dateline、reason |
| `pre_forum_creditslog` | 0 | 忽略 | 快照中为 0 行。 | uid、fromto、sendcredits、receivecredits、send、receive |
| `pre_forum_debate` | 0 | 忽略 | 快照中为 0 行。 | tid、uid、starttime、endtime、affirmdebaters、negadebaters |
| `pre_forum_debatepost` | 0 | 忽略 | 快照中为 0 行。 | pid、stand、tid、uid、dateline、voters |
| `pre_forum_faq` | 56 | 使用 | 保留有实质内容的站点帮助。 | id、fpid、displayorder、identifier、keyword、title |
| `pre_forum_filter_post` | 1,463,977 | 备查 | 旧回帖长度索引，没有回帖正文，不能单独判定内容价值。 | tid、pid、postlength |
| `pre_forum_forum` | 189 | 使用 | 核对板块、上级板块的开放状态、板块访客限制和密码，提取栏目名。 | fid、fup、type、name、status、displayorder |
| `pre_forum_forum_threadtable` | 0 | 忽略 | 快照中为 0 行。 | fid、threadtableid、threads、posts |
| `pre_forum_forumfield` | 190 | 使用 | 核对板块、上级板块的开放状态、板块访客限制和密码，提取栏目名。 | fid、description、password、icon、redirect、attachextensions |
| `pre_forum_forumrecommend` | 0 | 忽略 | 快照中为 0 行。 | fid、tid、typeid、displayorder、subject、author |
| `pre_forum_gift` | 41 | 忽略 | 旧站运营活动、道具或商业数据。 | gift_id、name、image、url、cost、num |
| `pre_forum_gift_member` | 22 | 忽略 | 账号、授权、运营或用户关系数据。 | id、uid、gift_id、gift_name、cost、status |
| `pre_forum_groupcreditslog` | 588 | 忽略 | 访问、交易、互动或运行记录，不作为作品内容。 | fid、uid、logdate |
| `pre_forum_groupfield` | 1,022 | 忽略 | 按表结构核查为旧站业务辅助数据，本批未发现需要单独归档的作品正文。 | fid、privacy、dateline、type、data |
| `pre_forum_groupinvite` | 1 | 忽略 | 账号、授权、运营或用户关系数据。 | fid、uid、inviteuid、dateline |
| `pre_forum_grouplevel` | 3 | 忽略 | 按表结构核查为旧站业务辅助数据，本批未发现需要单独归档的作品正文。 | levelid、type、leveltitle、creditshigher、creditslower、icon |
| `pre_forum_groupuser` | 1,610 | 忽略 | 账号、授权、运营或用户关系数据。 | fid、uid、username、level、threads、replies |
| `pre_forum_hotreply_member` | 109,312 | 忽略 | 账号、授权、运营或用户关系数据。 | tid、pid、uid、attitude |
| `pre_forum_hotreply_number` | 23,164 | 忽略 | 访问、交易、互动或运行记录，不作为作品内容。 | pid、tid、support、against、total |
| `pre_forum_imagetype` | 8 | 忽略 | 旧站配置、插件、展示模板或缓存。 | typeid、available、name、type、displayorder、directory |
| `pre_forum_medal` | 28 | 忽略 | 旧站运营活动、道具或商业数据。 | medalid、name、available、image、type、displayorder |
| `pre_forum_medallog` | 3,636 | 忽略 | 访问、交易、互动或运行记录，不作为作品内容。 | id、uid、medalid、type、dateline、expiration |
| `pre_forum_memberrecommend` | 270,159 | 忽略 | 账号、授权、运营或用户关系数据。 | tid、recommenduid、dateline |
| `pre_forum_moderator` | 65 | 忽略 | 旧站管理与审核工作数据。 | uid、fid、displayorder、inherited |
| `pre_forum_modwork` | 1,330 | 忽略 | 旧站管理与审核工作数据。 | uid、modaction、dateline、count、posts |
| `pre_forum_newthread` | 0 | 忽略 | 快照中为 0 行。 | tid、fid、dateline |
| `pre_forum_onlinelist` | 1 | 忽略 | 按表结构核查为旧站业务辅助数据，本批未发现需要单独归档的作品正文。 | groupid、displayorder、title、url |
| `pre_forum_optionvalue11` | 756 | 备查 | 交易、招募、求职或其他游戏的分类索引，本批排除对应内容。 | fuwuqi、baotuan4、jiaoyileixing、tid、fid、dateline |
| `pre_forum_optionvalue12` | 162 | 校对 | 按当前主题的 sortid 对照分类副本，缺少字段时仅补允许的玩法字段。 | fuwuqi、tid、fid、dateline、expiration、raidnames |
| `pre_forum_optionvalue13` | 365 | 备查 | 交易、招募、求职或其他游戏的分类索引，本批排除对应内容。 | mydaqu、fuwuqi、mytime、myrole、baotuan4、tid |
| `pre_forum_optionvalue15` | 2,823 | 校对 | 按当前主题的 sortid 对照分类副本，缺少字段时仅补允许的玩法字段。 | macrooldid、macronewid、tid、fid、dateline、expiration |
| `pre_forum_optionvalue17` | 101 | 校对 | 按当前主题的 sortid 对照分类副本，缺少字段时仅补允许的玩法字段。 | pet_type、pey_from、pet_name、pet_star、pet_dot、pet_intro |
| `pre_forum_optionvalue18` | 1,830 | 校对 | 按当前主题的 sortid 对照分类副本，缺少字段时仅补允许的玩法字段。 | k_type、k_mp、k_customize、k_yyq、downurl、tid |
| `pre_forum_optionvalue20` | 662 | 校对 | 按当前主题的 sortid 对照分类副本，缺少字段时仅补允许的玩法字段。 | fbtime、fbname、fbboss、raidnames、fuwuqi、tid |
| `pre_forum_optionvalue24` | 67 | 校对 | 按当前主题的 sortid 对照分类副本，缺少字段时仅补允许的玩法字段。 | log_date、log_author、tid、fid、dateline、expiration |
| `pre_forum_optionvalue25` | 40 | 备查 | 交易、招募、求职或其他游戏的分类索引，本批排除对应内容。 | join_role、join_main、join_other、join_date、join_email、join_weibo |
| `pre_forum_optionvalue26` | 20 | 备查 | 交易、招募、求职或其他游戏的分类索引，本批排除对应内容。 | join_role、join_main、join_date2、join_contactid、join_email、tid |
| `pre_forum_optionvalue28` | 59 | 校对 | 按当前主题的 sortid 对照分类副本，缺少字段时仅补允许的玩法字段。 | raidbanner、raidbannerbg、raidbannerrpt、author_wb、book_name、book_author |
| `pre_forum_optionvalue30` | 39 | 校对 | 按当前主题的 sortid 对照分类副本，缺少字段时仅补允许的玩法字段。 | dream_type、dream_map、dream_count、dream_cd、dream_before、dream_after |
| `pre_forum_optionvalue31` | 1 | 校对 | 按当前主题的 sortid 对照分类副本，缺少字段时仅补允许的玩法字段。 | dream_name、dream_map、dream_count、dream_cd、dream_before、dream_after |
| `pre_forum_optionvalue32` | 1 | 校对 | 按当前主题的 sortid 对照分类副本，缺少字段时仅补允许的玩法字段。 | author_wb、book_author、tid、fid、dateline、expiration |
| `pre_forum_optionvalue33` | 77 | 备查 | 交易、招募、求职或其他游戏的分类索引，本批排除对应内容。 | game_sex、game_owid、game_status、game_owrole、tid、fid |
| `pre_forum_optionvalue34` | 8 | 备查 | 交易、招募、求职或其他游戏的分类索引，本批排除对应内容。 | game_sex、game_status、game_lolid、game_lolrole、tid、fid |
| `pre_forum_optionvalue5` | 353 | 校对 | 按当前主题的 sortid 对照分类副本，缺少字段时仅补允许的玩法字段。 | chajian2111、chajian1112、chajian2411、chajian2311、chajian2511、chajian2611 |
| `pre_forum_optionvalue8` | 76 | 校对 | 按当前主题的 sortid 对照分类副本，缺少字段时仅补允许的玩法字段。 | snow1、snow3、snow4、snow5、snow6、chajian2311 |
| `pre_forum_optionvalue9` | 632 | 备查 | 交易、招募、求职或其他游戏的分类索引，本批排除对应内容。 | raidyy、raidin、raidtime、raidname、jx3fuwuqi、tid |
| `pre_forum_order` | 1,431 | 忽略 | 访问、交易、互动或运行记录，不作为作品内容。 | orderid、status、buyer、admin、uid、amount |
| `pre_forum_poll` | 11 | 忽略 | 按表结构核查为旧站业务辅助数据，本批未发现需要单独归档的作品正文。 | tid、overt、multiple、visible、maxchoices、isimage |
| `pre_forum_polloption` | 56 | 使用 | 保留相关主题的选项与票数，忽略投票人清单。 | polloptionid、tid、votes、displayorder、polloption、voterids |
| `pre_forum_polloption_image` | 8 | 忽略 | 按表结构核查为旧站业务辅助数据，本批未发现需要单独归档的作品正文。 | aid、poid、tid、pid、uid、filename |
| `pre_forum_pollvoter` | 108 | 忽略 | 按表结构核查为旧站业务辅助数据，本批未发现需要单独归档的作品正文。 | tid、uid、username、options、dateline |
| `pre_forum_post` | 3,114,488 | 使用 | 关联可见主题和首帖，保留原 TID、PID。对回复另行筛选。 | pid、fid、tid、first、author、authorid |
| `pre_forum_post_location` | 107 | 忽略 | 按表结构核查为旧站业务辅助数据，本批未发现需要单独归档的作品正文。 | pid、tid、uid、mapx、mapy、location |
| `pre_forum_post_moderate` | 2 | 忽略 | 旧站管理与审核工作数据。 | id、status、dateline |
| `pre_forum_post_tableid` | 887 | 忽略 | 按表结构核查为旧站业务辅助数据，本批未发现需要单独归档的作品正文。 | pid |
| `pre_forum_postcache` | 2 | 忽略 | 旧站配置、插件、展示模板或缓存。 | pid、comment、rate、dateline |
| `pre_forum_postcomment` | 3,304 | 使用 | 对归档主题、楼层、文章、专题或日志筛选公开评论。 | id、tid、pid、author、authorid、dateline |
| `pre_forum_postlog` | 0 | 忽略 | 快照中为 0 行。 | pid、tid、fid、uid、action、dateline |
| `pre_forum_poststick` | 106 | 忽略 | 按表结构核查为旧站业务辅助数据，本批未发现需要单独归档的作品正文。 | tid、pid、position、dateline |
| `pre_forum_promotion` | 0 | 忽略 | 快照中为 0 行。 | ip、uid、username |
| `pre_forum_ratelog` | 9,425 | 忽略 | 访问、交易、互动或运行记录，不作为作品内容。 | pid、uid、username、extcredits、dateline、score |
| `pre_forum_relatedthread` | 0 | 忽略 | 快照中为 0 行。 | tid、type、expiration、keywords、relatedthreads |
| `pre_forum_replycredit` | 39 | 忽略 | 访问、交易、互动或运行记录，不作为作品内容。 | tid、extcredits、extcreditstype、times、membertimes、random |
| `pre_forum_rsscache` | 283 | 忽略 | 旧站配置、插件、展示模板或缓存。 | lastupdate、fid、tid、dateline、forum、author |
| `pre_forum_sofa` | 6,650 | 忽略 | 访问、交易、互动或运行记录，不作为作品内容。 | tid、fid |
| `pre_forum_spacecache` | 3,709 | 忽略 | 旧站配置、插件、展示模板或缓存。 | uid、variable、value、expiration |
| `pre_forum_statlog` | 29,839 | 忽略 | 访问、交易、互动或运行记录，不作为作品内容。 | logdate、fid、type、value |
| `pre_forum_thread` | 12,570 | 使用 | 关联可见主题和首帖，保留原 TID、PID。对回复另行筛选。 | tid、fid、posttableid、typeid、sortid、readperm |
| `pre_forum_thread_moderate` | 4 | 忽略 | 旧站管理与审核工作数据。 | id、status、dateline |
| `pre_forum_threadaddviews` | 1 | 忽略 | 访问、交易、互动或运行记录，不作为作品内容。 | tid、addviews |
| `pre_forum_threadcalendar` | 1,007 | 忽略 | 按表结构核查为旧站业务辅助数据，本批未发现需要单独归档的作品正文。 | cid、fid、dateline、hotnum |
| `pre_forum_threadclass` | 238 | 使用 | 关联已收录主题的分类或标签。 | typeid、fid、name、displayorder、icon、moderators |
| `pre_forum_threadclosed` | 32 | 忽略 | 按表结构核查为旧站业务辅助数据，本批未发现需要单独归档的作品正文。 | tid、redirect |
| `pre_forum_threaddisablepos` | 0 | 忽略 | 快照中为 0 行。 | tid |
| `pre_forum_threadhidelog` | 0 | 忽略 | 快照中为 0 行。 | tid、uid |
| `pre_forum_threadhot` | 1,635 | 忽略 | 访问、交易、互动或运行记录，不作为作品内容。 | cid、fid、tid |
| `pre_forum_threadimage` | 5,441 | 备查 | 缩略图索引，原附件已按楼层归档。 | tid、attachment、remote |
| `pre_forum_threadlog` | 0 | 忽略 | 快照中为 0 行。 | tid、fid、uid、otherid、action、expiry |
| `pre_forum_threadmod` | 2 | 忽略 | 按表结构核查为旧站业务辅助数据，本批未发现需要单独归档的作品正文。 | tid、uid、username、dateline、expiration、action |
| `pre_forum_threadpartake` | 3,138,621 | 忽略 | 按表结构核查为旧站业务辅助数据，本批未发现需要单独归档的作品正文。 | tid、uid、dateline |
| `pre_forum_threadpreview` | 5,639 | 忽略 | 访问、交易、互动或运行记录，不作为作品内容。 | tid、relay、content |
| `pre_forum_threadprofile` | 2 | 忽略 | 按表结构核查为旧站业务辅助数据，本批未发现需要单独归档的作品正文。 | id、name、template、global |
| `pre_forum_threadprofile_group` | 0 | 忽略 | 快照中为 0 行。 | gid、tpid |
| `pre_forum_threadrush` | 2 | 忽略 | 按表结构核查为旧站业务辅助数据，本批未发现需要单独归档的作品正文。 | tid、stopfloor、starttimefrom、starttimeto、rewardfloor、creditlimit |
| `pre_forum_threadtype` | 19 | 备查 | 旧分类信息模板，重建历史表单样式时可查。 | typeid、fid、displayorder、name、description、icon |
| `pre_forum_tops` | 1 | 备查 | 旧站外链头条，可作为站史线索。 | id、sitesurl、title、summary、dateline |
| `pre_forum_trade` | 3 | 忽略 | 旧站运营活动、道具或商业数据。 | tid、pid、typeid、sellerid、seller、account |
| `pre_forum_tradecomment` | 0 | 忽略 | 快照中为 0 行。 | id、orderid、pid、type、raterid、rater |
| `pre_forum_tradelog` | 0 | 忽略 | 快照中为 0 行。 | tid、pid、orderid、tradeno、paytype、subject |
| `pre_forum_typeoption` | 178 | 使用 | 提取实际分类字段，按字典还原职业、心法、副本等枚举。 | optionid、classid、displayorder、expiration、protect、title |
| `pre_forum_typeoptionvar` | 71,116 | 使用 | 提取实际分类字段，按字典还原职业、心法、副本等枚举。 | sortid、tid、fid、optionid、expiration、value |
| `pre_forum_typevar` | 181 | 备查 | 分类表单布局，可核对旧字段的排序和可见范围。 | sortid、optionid、available、required、unchangeable、search |
| `pre_forum_warning` | 16 | 忽略 | 旧站管理与审核工作数据。 | wid、pid、operatorid、operator、authorid、author |
| `pre_forum_zizhu_ad` | 1 | 忽略 | 旧站运营活动、道具或商业数据。 | id、uid、name、title、links、dateline |
| `pre_home_album` | 285 | 备查 | 个人相册，若单独整理玩家影像需核对相册隐私。 | albumid、albumname、catid、uid、username、dateline |
| `pre_home_album_category` | 0 | 忽略 | 快照中为 0 行。 | catid、upid、catname、num、displayorder |
| `pre_home_appcreditlog` | 0 | 忽略 | 快照中为 0 行。 | logid、uid、appid、appname、type、credit |
| `pre_home_blacklist` | 1 | 忽略 | 社区动态或个人空间活动，本批聚焦作品及其讨论。 | uid、buid、dateline |
| `pre_home_blog` | 216 | 使用 | 仅公开、未加密的玩家日志，按日志 ID 关联正文及分类。 | blogid、uid、username、subject、classid、catid |
| `pre_home_blog_category` | 0 | 忽略 | 快照中为 0 行。 | catid、upid、catname、num、displayorder |
| `pre_home_blog_moderate` | 0 | 忽略 | 快照中为 0 行。 | id、status、dateline |
| `pre_home_blogfield` | 216 | 使用 | 仅公开、未加密的玩家日志，按日志 ID 关联正文及分类。 | blogid、uid、pic、tag、message、postip |
| `pre_home_class` | 29 | 使用 | 仅公开、未加密的玩家日志，按日志 ID 关联正文及分类。 | classid、classname、uid、dateline |
| `pre_home_click` | 15 | 忽略 | 访问、交易、互动或运行记录，不作为作品内容。 | clickid、name、icon、idtype、available、displayorder |
| `pre_home_clickuser` | 138 | 忽略 | 账号、授权、运营或用户关系数据。 | uid、username、id、idtype、clickid、dateline |
| `pre_home_comment` | 379 | 使用 | 对归档主题、楼层、文章、专题或日志筛选公开评论。 | cid、uid、id、idtype、authorid、author |
| `pre_home_comment_moderate` | 0 | 忽略 | 快照中为 0 行。 | id、idtype、status、dateline |
| `pre_home_docomment` | 13 | 忽略 | 社区动态或个人空间活动，本批聚焦作品及其讨论。 | id、upid、doid、uid、username、dateline |
| `pre_home_doing` | 535 | 忽略 | 社区动态或个人空间活动，本批聚焦作品及其讨论。 | doid、uid、username、from、dateline、message |
| `pre_home_doing_moderate` | 0 | 忽略 | 快照中为 0 行。 | id、status、dateline |
| `pre_home_favorite` | 16,620 | 忽略 | 访问、交易、互动或运行记录，不作为作品内容。 | favid、uid、id、idtype、spaceuid、title |
| `pre_home_feed` | 22 | 忽略 | 社区动态或个人空间活动，本批聚焦作品及其讨论。 | feedid、appid、icon、uid、username、dateline |
| `pre_home_feed_app` | 0 | 忽略 | 快照中为 0 行。 | feedid、appid、icon、uid、username、dateline |
| `pre_home_follow` | 5,843 | 忽略 | 社区动态或个人空间活动，本批聚焦作品及其讨论。 | uid、username、followuid、fusername、bkname、status |
| `pre_home_follow_feed` | 0 | 忽略 | 快照中为 0 行。 | feedid、uid、username、tid、note、dateline |
| `pre_home_follow_feed_archiver` | 6,781 | 忽略 | 社区动态或个人空间活动，本批聚焦作品及其讨论。 | feedid、uid、username、tid、note、dateline |
| `pre_home_friend` | 8,218 | 忽略 | 社区动态或个人空间活动，本批聚焦作品及其讨论。 | uid、fuid、fusername、gid、num、dateline |
| `pre_home_friend_request` | 1,618 | 忽略 | 社区动态或个人空间活动，本批聚焦作品及其讨论。 | uid、fuid、fusername、gid、note、dateline |
| `pre_home_friendlog` | 4,031 | 忽略 | 访问、交易、互动或运行记录，不作为作品内容。 | uid、fuid、action、dateline |
| `pre_home_notification` | 871,791 | 忽略 | 社区动态或个人空间活动，本批聚焦作品及其讨论。 | id、uid、type、new、authorid、author |
| `pre_home_pic` | 2,474 | 备查 | 玩家相册图片，不等同于帖子附件。 | picid、albumid、uid、username、dateline、postip |
| `pre_home_pic_moderate` | 0 | 忽略 | 快照中为 0 行。 | id、status、dateline |
| `pre_home_picfield` | 14 | 备查 | 相册图片说明，需按相册可见性另作整理。 | picid、hotuser |
| `pre_home_poke` | 28 | 忽略 | 社区动态或个人空间活动，本批聚焦作品及其讨论。 | uid、fromuid、fromusername、note、dateline、iconid |
| `pre_home_pokearchive` | 63 | 忽略 | 社区动态或个人空间活动，本批聚焦作品及其讨论。 | pid、pokeuid、uid、fromuid、note、dateline |
| `pre_home_share` | 29 | 忽略 | 社区动态或个人空间活动，本批聚焦作品及其讨论。 | sid、itemid、type、uid、username、fromuid |
| `pre_home_share_moderate` | 0 | 忽略 | 快照中为 0 行。 | id、status、dateline |
| `pre_home_show` | 0 | 忽略 | 快照中为 0 行。 | uid、username、unitprice、credit、note |
| `pre_home_specialuser` | 0 | 忽略 | 快照中为 0 行。 | uid、username、status、dateline、reason、opuid |
| `pre_home_userapp` | 16 | 忽略 | 账号、授权、运营或用户关系数据。 | uid、appid、appname、privacy、allowsidenav、allowfeed |
| `pre_home_userappfield` | 16 | 忽略 | 账号、授权、运营或用户关系数据。 | uid、appid、profilelink、myml |
| `pre_home_visitor` | 0 | 忽略 | 快照中为 0 行。 | uid、vuid、vusername、dateline |
| `pre_hux_city_online` | 0 | 忽略 | 快照中为 0 行。 | eid、username、appid、ontime |
| `pre_hux_kami` | 0 | 忽略 | 快照中为 0 行。 | id、kami、kid、state |
| `pre_hux_wx` | 609 | 忽略 | 按表结构核查为旧站业务辅助数据，本批未发现需要单独归档的作品正文。 | openid、uid、cjpass |
| `pre_hux_wx_action` | 0 | 忽略 | 快照中为 0 行。 | openid、action、type、dateline |
| `pre_hux_wx_config` | 8 | 忽略 | 旧站配置、插件、展示模板或缓存。 | id、appid、appcmd、appcmdtxt、configs、paixu |
| `pre_hux_wx_login` | 1 | 忽略 | 访问、交易、互动或运行记录，不作为作品内容。 | id、uid、dateline |
| `pre_hux_wx_robot` | 1 | 忽略 | 按表结构核查为旧站业务辅助数据，本批未发现需要单独归档的作品正文。 | id、appcmd、cmdback、type |
| `pre_hux_wx_userjp` | 0 | 忽略 | 快照中为 0 行。 | id、uid、name、type、state、jfnum |
| `pre_hux_zp` | 7 | 忽略 | 按表结构核查为旧站业务辅助数据，本批未发现需要单独归档的作品正文。 | id、name、type、jfnum、gailv、num |
| `pre_hux_zp2_userjp` | 2 | 忽略 | 账号、授权、运营或用户关系数据。 | id、uid、name、type、state、jfnum |
| `pre_hux_zp_user` | 1 | 忽略 | 账号、授权、运营或用户关系数据。 | uid、playnum、dateline、info |
| `pre_hux_zp_userjp` | 4 | 忽略 | 账号、授权、运营或用户关系数据。 | id、uid、name、type、state、jfnum |
| `pre_iplus_gezi` | 3 | 忽略 | 按表结构核查为旧站业务辅助数据，本批未发现需要单独归档的作品正文。 | id、uid、username、title、style、url |
| `pre_lev_ad` | 5 | 忽略 | 旧站配置、插件、展示模板或缓存。 | id、status、types、links、mypics、picfid |
| `pre_lev_egg` | 3 | 忽略 | 旧站配置、插件、展示模板或缓存。 | id、uid、username、ip、num、isaward |
| `pre_lev_pop` | 1 | 忽略 | 旧站配置、插件、展示模板或缓存。 | id、uid、username、ip、num、isaward |
| `pre_lev_robot` | 0 | 忽略 | 快照中为 0 行。 | id、actid、uid、name、tel、address |
| `pre_lev_user_setting` | 0 | 忽略 | 快照中为 0 行。 | id、typeid、uid、bbsname、nick、setname |
| `pre_lev_user_sm` | 0 | 忽略 | 快照中为 0 行。 | id、uid、bbsname、utype、typeid、conuid |
| `pre_mobile_setting` | 2 | 忽略 | 账号、授权、运营或用户关系数据。 | skey、svalue |
| `pre_mobile_wechat_authcode` | 1 | 忽略 | 账号、授权、运营或用户关系数据。 | sid、code、uid、status、createtime |
| `pre_mobile_wechat_masssend` | 0 | 忽略 | 快照中为 0 行。 | id、type、name、resource_id、group_id、text |
| `pre_mobile_wechat_resource` | 1 | 忽略 | 账号、授权、运营或用户关系数据。 | id、name、dateline、type、data |
| `pre_mobile_wsq_threadlist` | 5,429 | 忽略 | 账号、授权、运营或用户关系数据。 | skey、svalue |
| `pre_mobileoem_member` | 0 | 忽略 | 快照中为 0 行。 | uid、newpush |
| `pre_mobileoem_pushthreads` | 0 | 忽略 | 快照中为 0 行。 | uid、type、tid、dateline |
| `pre_mpage_weibo` | 23,127 | 忽略 | 账号、授权、运营或用户关系数据。 | uid、username、sina_uid、sina_username、token、remind_in |
| `pre_mukioplayer_comment` | 3 | 忽略 | 按表结构核查为旧站业务辅助数据，本批未发现需要单独归档的作品正文。 | id、pid、vid、uid、message、color |
| `pre_myrepeats` | 0 | 忽略 | 快照中为 0 行。 | uid、username、logindata、locked、lastswitch、comment |
| `pre_plugin_auction` | 2 | 忽略 | 旧站运营活动、道具或商业数据。 | tid、uid、username、aid、status、extid |
| `pre_plugin_auction_message` | 1 | 忽略 | 旧站运营活动、道具或商业数据。 | mid、tid、message、uid |
| `pre_plugin_auction_xml` | 0 | 忽略 | 快照中为 0 行。 | clientid、sign |
| `pre_plugin_auctionapply` | 0 | 忽略 | 快照中为 0 行。 | applyid、tid、username、uid、dateline、cur_price |
| `pre_plugin_daka` | 511,468 | 忽略 | 访问、交易、互动或运行记录，不作为作品内容。 | id、uid、timestamp、jinbi、alldays |
| `pre_plugin_daka_user` | 67,002 | 忽略 | 账号、授权、运营或用户关系数据。 | id、uid、username、allday、money、timestamp |
| `pre_plugin_k_gaiming_log` | 230 | 忽略 | 访问、交易、互动或运行记录，不作为作品内容。 | lid、uid、creditunit、creditnum、oldname、newname |
| `pre_portal_article_content` | 1,700 | 使用 | 按公开栏目归集标题与分页正文，仅跳转的头条另建索引。 | cid、aid、id、idtype、title、content |
| `pre_portal_article_count` | 1,645 | 忽略 | 访问、交易、互动或运行记录，不作为作品内容。 | aid、catid、viewnum、commentnum、favtimes、sharetimes |
| `pre_portal_article_moderate` | 33 | 忽略 | 旧站管理与审核工作数据。 | id、status、dateline |
| `pre_portal_article_related` | 2 | 备查 | 旧门户手工关联，可用于补充文章间推荐。 | aid、raid、displayorder |
| `pre_portal_article_title` | 1,506 | 使用 | 按公开栏目归集标题与分页正文，仅跳转的头条另建索引。 | aid、catid、bid、uid、username、title |
| `pre_portal_article_trash` | 139 | 使用 | 仅作排除依据，检查回收记录或旧站安全标记。 | aid、content |
| `pre_portal_attachment` | 175 | 使用 | 保留可归属已收录文章的附件引用。 | attachid、uid、dateline、filename、filetype、filesize |
| `pre_portal_category` | 1 | 使用 | 按公开栏目归集标题与分页正文，仅跳转的头条另建索引。 | catid、upid、catname、articles、allowcomment、displayorder |
| `pre_portal_category_permission` | 0 | 忽略 | 快照中为 0 行。 | catid、uid、allowpublish、allowmanage、inheritedcatid |
| `pre_portal_comment` | 1,449 | 使用 | 对归档主题、楼层、文章、专题或日志筛选公开评论。 | cid、uid、username、id、idtype、postip |
| `pre_portal_comment_moderate` | 0 | 忽略 | 快照中为 0 行。 | id、idtype、status、dateline |
| `pre_portal_rsscache` | 255 | 忽略 | 旧站配置、插件、展示模板或缓存。 | lastupdate、catid、aid、dateline、catname、author |
| `pre_portal_topic` | 84 | 使用 | 按公开专题布局的模块顺序提取攻略、视频或已收录的内容索引。 | topicid、title、name、domain、summary、keyword |
| `pre_portal_topic_pic` | 0 | 忽略 | 快照中为 0 行。 | picid、topicid、uid、username、dateline、filename |
| `pre_qqy_ltnclog` | 202 | 忽略 | 访问、交易、互动或运行记录，不作为作品内容。 | id、uid、name、logtime、status |
| `pre_security_evilpost` | 2,465 | 使用 | 仅作排除依据，检查回收记录或旧站安全标记。 | pid、tid、type、evilcount、eviltype、createtime |
| `pre_security_eviluser` | 0 | 忽略 | 快照中为 0 行。 | uid、evilcount、eviltype、createtime、operateresult、isreported |
| `pre_security_failedlog` | 0 | 忽略 | 快照中为 0 行。 | id、reporttype、tid、pid、uid、failcount |
| `pre_server` | 323 | 备查 | 历史游戏区服字典，可用于站史专题。 | server_id、server_ip、name、status、history、area |
| `pre_server_member` | 3,384 | 忽略 | 账号、授权、运营或用户关系数据。 | id、server_id、istop、iscollect、issubscribe、backgroundcolor |
| `pre_smart_video` | 17 | 使用 | 公开的视频说明、原播放地址、分类与内容性评论。 | cid、cup、type、name、displayorder |
| `pre_smart_video_post` | 381 | 使用 | 公开的视频说明、原播放地址、分类与内容性评论。 | pid、tid、fname、author、authorid、audio |
| `pre_smart_video_thread` | 308 | 使用 | 公开的视频说明、原播放地址、分类与内容性评论。 | tid、author、authorid、subject、coverimg、grade |
| `pre_smart_video_user` | 80 | 忽略 | 账号、授权、运营或用户关系数据。 | id、tid、subject、uid、username、threads |
| `pre_smart_video_xml` | 1 | 忽略 | 按表结构核查为旧站业务辅助数据，本批未发现需要单独归档的作品正文。 | clientid、sign |
| `pre_study_daily_attendance` | 33,609 | 忽略 | 访问、交易、互动或运行记录，不作为作品内容。 | id、uid、dateline |
| `pre_study_daily_attendance_continuous_sign` | 10,382 | 忽略 | 访问、交易、互动或运行记录，不作为作品内容。 | id、uid、conti_days |
| `pre_tom_weixin_reply` | 0 | 忽略 | 快照中为 0 行。 | id、reply_cmd、reply_type、reply_desc、reply_text、part1 |
| `pre_tpexam_chapter` | 0 | 忽略 | 快照中为 0 行。 | id、chaptername、belongnode |
| `pre_tpexam_examrecord` | 2,076 | 忽略 | 访问、交易、互动或运行记录，不作为作品内容。 | id、uid、exam_type、usetime、date、score |
| `pre_tpexam_favorite` | 14 | 忽略 | 访问、交易、互动或运行记录，不作为作品内容。 | id、favorite_belongpaper、date、deserved1、deserved2、uid |
| `pre_tpexam_module` | 0 | 忽略 | 快照中为 0 行。 | id、module、reserved、value、belongpaper |
| `pre_tpexam_module_item` | 0 | 忽略 | 快照中为 0 行。 | id、modulename、moduledesc、modulefailtips |
| `pre_tpexam_paper` | 1 | 使用 | 归并公开副本试卷、题目和答案。 | id、belong、shorturl、name、papertime、needlogin |
| `pre_tpexam_permission` | 7 | 忽略 | 账号、授权、运营或用户关系数据。 | id、skey、svalue |
| `pre_tpexam_setting` | 5 | 忽略 | 旧站配置、插件、展示模板或缓存。 | skey、svalue |
| `pre_tpexam_tiku_danxuan` | 7 | 使用 | 归并公开副本试卷、题目和答案。 | id、ask、option1、option2、option3、option4 |
| `pre_tpexam_tiku_duoxuan` | 1 | 使用 | 归并公开副本试卷、题目和答案。 | id、ask、option1、option2、option3、option4 |
| `pre_tpexam_tiku_panduan` | 2 | 使用 | 归并公开副本试卷、题目和答案。 | id、ask、answer、belong_paper、score、data |
| `pre_tpexam_tiku_peiwu` | 0 | 忽略 | 快照中为 0 行。 | id、ask、belong_paper、score、nickname、option1 |
| `pre_tpexam_tiku_tiankong` | 0 | 忽略 | 快照中为 0 行。 | id、ask、answer、score、belong_paper、data |
| `pre_tpexam_tiku_wenda` | 1 | 使用 | 归并公开副本试卷、题目和答案。 | id、ask、answer、belong_paper、score、data |
| `pre_tpexam_tiku_yuedulijie` | 0 | 忽略 | 快照中为 0 行。 | id、ask、child_danxuan、belong_paper、score、nickname |
| `pre_tpexam_timu` | 0 | 忽略 | 快照中为 0 行。 | id、timu、answer1、answer2、answer3、answer4 |
| `pre_tpexam_type` | 11 | 忽略 | 按表结构核查为旧站业务辅助数据，本批未发现需要单独归档的作品正文。 | id、parent、name、shorturl、total |
| `pre_tpexam_useranswer` | 2,076 | 忽略 | 账号、授权、运营或用户关系数据。 | id、belongrecord、danxuan、duoxuan、panduan、tiankong |
| `pre_tpexam_verify` | 1 | 忽略 | 旧站管理与审核工作数据。 | id、uid、name、company、idcard、student_id |
| `pre_tpexam_verify_data` | 0 | 忽略 | 快照中为 0 行。 | id、username、idcard、company、student_id、uid |
| `pre_ucenter_admins` | 0 | 忽略 | 快照中为 0 行。 | uid、username、allowadminsetting、allowadminapp、allowadminuser、allowadminbadword |
| `pre_ucenter_applications` | 3 | 忽略 | 账号、授权、运营或用户关系数据。 | appid、type、name、url、authkey、ip |
| `pre_ucenter_badwords` | 0 | 忽略 | 快照中为 0 行。 | id、admin、find、replacement、findpattern |
| `pre_ucenter_domains` | 0 | 忽略 | 快照中为 0 行。 | id、domain、ip |
| `pre_ucenter_failedlogins` | 5 | 忽略 | 账号、授权、运营或用户关系数据。 | ip、count、lastupdate |
| `pre_ucenter_feeds` | 0 | 忽略 | 快照中为 0 行。 | feedid、appid、icon、uid、username、dateline |
| `pre_ucenter_friends` | 0 | 忽略 | 快照中为 0 行。 | uid、friendid、direction、version、delstatus、comment |
| `pre_ucenter_mailqueue` | 0 | 忽略 | 快照中为 0 行。 | mailid、touid、tomail、frommail、subject、message |
| `pre_ucenter_memberfields` | 289,198 | 忽略 | 账号、授权、运营或用户关系数据。 | uid、blacklist |
| `pre_ucenter_members` | 189,481 | 忽略 | 账号、授权、运营或用户关系数据。 | uid、username、password、email、myid、myidkey |
| `pre_ucenter_mergemembers` | 0 | 忽略 | 快照中为 0 行。 | appid、username |
| `pre_ucenter_newpm` | 592 | 忽略 | 账号、授权、运营或用户关系数据。 | uid |
| `pre_ucenter_notelist` | 0 | 忽略 | 快照中为 0 行。 | noteid、operation、closed、totalnum、succeednum、getdata |
| `pre_ucenter_pm_indexes` | 6,057 | 忽略 | 账号、授权、运营或用户关系数据。 | pmid、plid |
| `pre_ucenter_pm_lists` | 2,778 | 忽略 | 账号、授权、运营或用户关系数据。 | plid、authorid、pmtype、subject、members、min_max |
| `pre_ucenter_pm_members` | 5,036 | 忽略 | 账号、授权、运营或用户关系数据。 | plid、uid、isnew、pmnum、lastupdate、lastdateline |
| `pre_ucenter_pm_messages_0` | 613 | 忽略 | 账号、授权、运营或用户关系数据。 | pmid、plid、authorid、message、delstatus、dateline |
| `pre_ucenter_pm_messages_1` | 520 | 忽略 | 账号、授权、运营或用户关系数据。 | pmid、plid、authorid、message、delstatus、dateline |
| `pre_ucenter_pm_messages_2` | 617 | 忽略 | 账号、授权、运营或用户关系数据。 | pmid、plid、authorid、message、delstatus、dateline |
| `pre_ucenter_pm_messages_3` | 594 | 忽略 | 账号、授权、运营或用户关系数据。 | pmid、plid、authorid、message、delstatus、dateline |
| `pre_ucenter_pm_messages_4` | 601 | 忽略 | 账号、授权、运营或用户关系数据。 | pmid、plid、authorid、message、delstatus、dateline |
| `pre_ucenter_pm_messages_5` | 662 | 忽略 | 账号、授权、运营或用户关系数据。 | pmid、plid、authorid、message、delstatus、dateline |
| `pre_ucenter_pm_messages_6` | 666 | 忽略 | 账号、授权、运营或用户关系数据。 | pmid、plid、authorid、message、delstatus、dateline |
| `pre_ucenter_pm_messages_7` | 603 | 忽略 | 账号、授权、运营或用户关系数据。 | pmid、plid、authorid、message、delstatus、dateline |
| `pre_ucenter_pm_messages_8` | 529 | 忽略 | 账号、授权、运营或用户关系数据。 | pmid、plid、authorid、message、delstatus、dateline |
| `pre_ucenter_pm_messages_9` | 646 | 忽略 | 账号、授权、运营或用户关系数据。 | pmid、plid、authorid、message、delstatus、dateline |
| `pre_ucenter_protectedmembers` | 0 | 忽略 | 快照中为 0 行。 | uid、username、appid、dateline、admin |
| `pre_ucenter_settings` | 26 | 忽略 | 账号、授权、运营或用户关系数据。 | k、v |
| `pre_ucenter_sqlcache` | 0 | 忽略 | 快照中为 0 行。 | sqlid、data、expiry |
| `pre_ucenter_tags` | 0 | 忽略 | 快照中为 0 行。 | tagname、appid、data、expiration |
| `pre_ucenter_vars` | 7 | 忽略 | 账号、授权、运营或用户关系数据。 | name、value |
| `pre_wq_editor` | 0 | 忽略 | 快照中为 0 行。 | aid、identifier、idtype、idvalue、uid、username |
| `pre_yy_weixin_status` | 0 | 忽略 | 快照中为 0 行。 | wid、cmd、data、dateline、type |
| `pre_zb7com_vip_cache` | 0 | 忽略 | 快照中为 0 行。 | cname、ctype、dateline、data |

