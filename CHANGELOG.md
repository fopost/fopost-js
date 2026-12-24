# Changelog

All notable changes to `@fopost/sdk` are documented here.

## Unreleased

## 0.9.1

### Added

- `'whatsapp'` on the `Platform` union.

## 0.9.0

### Added

- `'linkedin-page'` on the `Platform` union.
- `designs` resource: `list`, `get`, `create`, `update`, `delete`, `listVersions`,
  `restoreVersion`, `duplicate`, `export`, `bulk`, `posts`, `textToSlides` and `fromPost` over
  `/v1/designs`. The design document travels as a plain object (`DesignDocument`); `update` and
  `restoreVersion` answer `{ data, version }`.
- `fonts` resource: `list` (library plus workspace uploads), `upload` (multipart, one file up to
  5 MB, taking a `Blob` or `{ data, filename, mimeType }` like `media.upload`) and `delete`.
- `videoEdits` resource: `ops`, `list`, `create` with `operations: [{ op, params }]`, and `get`.
  A job is queued; poll `get` until `status` is `succeeded` or `failed`.
- `media.generateAltText` describes a library image and answers `GeneratedAltText`. Uses AI
  credits; an empty balance answers `402`.

### Removed

- `ads`: the account tree (`accountTree`), campaign, ad set and network ad methods
  (`createCampaign`, `getCampaign`, `updateCampaign`, `deleteCampaign`, `duplicateCampaign`,
  `createAdSet`, `getAdSet`, `updateAdSet`, `deleteAdSet`, `duplicateAdSet`,
  `createNetworkAd`, `getNetworkAd`, `updateNetworkAd`, `deleteNetworkAd`,
  `duplicateNetworkAd`), creatives (`creatives`, `createCreative`, `getCreative`,
  `deleteCreative`), product catalogs, feeds and product sets (`catalogs` through
  `deleteProductSet`) and the Ad Library (`adLibrary`), with their types. The API no longer
  serves these routes.
- `ads.google`: keywords, keyword ideas and metrics, search terms, negative keyword lists,
  assets, asset groups, recommendations and the optimization score, with their types.
- Standalone ads (`ads.create`, `ads.list`, `ads.setStatus`, `ads.delete`), boosting,
  `bulkSetStatus`, audiences, lead forms, insights, pixels, conversions and the rest of
  `ads` and `ads.google` are unchanged.

## 0.8.0

### Added

- `posts.bulkImportValidate` and `posts.bulkImportCommit` take an optional `accounts` list
  (account ids or platform names), sent comma-separated and applied to every CSV row whose
  own `accounts` cell is empty.
- `ads` resource: Conversions API, pixels and custom conversions (`ads` scope only).
  `uploadConversions` takes an optional idempotency key and now returns
  `ConversionUploadResult` (`id`, `accepted`, `eventCount`, `replayed`); `sendConversions`
  requires the key and sends it as `Idempotency-Key`. `ConversionEvent` gains `eventId`,
  `actionSource`, `sourceUrl`, `externalId`, `clientIpAddress`, `clientUserAgent`,
  `clickId`, `browserId` and `contentIds`. New: `conversionEvents`, `pixels`, `createPixel`,
  `getPixel`, `updatePixel`, `sharePixel`, `pixelStats`, `eventMatchQuality`,
  `customConversions`, `createCustomConversion`, `getCustomConversion`,
  `updateCustomConversion`, `deleteCustomConversion`.
- `inbox.repost`, `inbox.unrepost`, `inbox.bookmark` and `inbox.unbookmark` act on an X item
  where `InboxItem.canRepost` or `canBookmark` is true (`inbox` + `publish`); `InboxItem`
  gains `reposted`, `bookmarked`, `canRepost` and `canBookmark`.
- `accounts.followXUser` and `accounts.unfollowXUser` follow an X user by numeric id from a
  connected X account and answer an `XFollowResult` (`inbox` + `publish`).
- `x.getPost` and `x.search` read a post or a recent search live from X with the account's
  own token (`inbox`), typed as `XPost`; `search` returns the page whole with `meta.nextToken`.
- A spent X balance answers `402 platform_balance_spent`. Existing X accounts must be
  reconnected before repost, bookmark and follow work: an older grant answers
  `409 reconnect_required`. Every one of these calls is an X API call metered to the workspace.
- `inbox.list`, `inbox.threads` and `inbox.conversations` take `status` (`unanswered`,
  `replied`, `resolved`), `since`, and `accountId` as one id or an array (sent comma-separated).
- `inbox.resolve` resolves every unanswered item of one type, optionally only on some accounts
  or before a date, and returns `{ resolved }`.

### Removed

- **Breaking:** `platform`, `q`, `state` and the `unanswered` sort on the inbox lists. The chat
  adapter's `receive` takes `status` (default `unanswered`) in place of `state` and `platform`.

- **Breaking:** the `blog` resource (`/v1/blog/*`: settings, website secret and test, keywords
  and articles), its `Blog*` types, `ArticlePublishedPayload`, `ArticlePublishedEvent` and the
  `article.published` webhook event name. The API no longer serves them; articles are ordinary
  posts. `blogs` is unchanged.

## 0.7.0

### Added

- `queue` resource: `listSlots`, `createSlot`, `updateSlot`, `deleteSlot`, `next` and `preview`
  over `/v1/queue`. `CreatePostInput` and `UpdatePostInput` take `schedule: 'queue'`, sent as
  `schedule` on the wire, to drop a post into the next free slot instead of `scheduleAt`.
- `posts.duplicate` copies a post into a new draft in the same workspace.
- `posts.unpublish` takes a live post down from every network and answers `UnpublishResult`;
  `posts.publishRuns`, `posts.analytics`, `posts.bulkImportValidate` and `posts.bulkImportCommit`
  (multipart CSV with `workspace_id`).
- `connectSessions` resource: `create` and `get` for hosted connect links.
- `webhooks` namespace on the client: `list`, `create` (answers `secret` once), `update`,
  `delete`, `test`, `deliveries`, `getDelivery` and `redeliver`. The `webhooks.verify` export
  is unchanged; `client.webhooks` is the REST side.
- `automations` resource: `list`, `get`, `create`, `update`, `delete`, `toggle`, `stats`,
  `trigger`, `listVersions`, `getVersion`, `restoreVersion`, `listRuns` and `getRun`. Inputs are
  camelCase (`triggerType`, `steps[].actionType`, `graph.edges[].sourceHandle`) as the API
  reads them; responses are typed in the API's snake_case.
- `logs.list` reads the API request log with its error summary and `before` cursor.
- `workspaces.create`, `update`, `delete` and `analytics`; `labels.get`, `create`, `update`
  and `delete`.
- `accounts.togglePrimary`, `validateCredentials`, `refreshToken`, `analyticsHistory`, and the
  communities family (`listCommunities`, `syncCommunities`, `searchCommunities`,
  `addCommunity`, `removeCommunity`).
- `analytics.overview`, `timeSeries`, `topPosts`, `labels`, `postsTable`, `postingStreak`,
  `demographics`, `inbox` and `collect`.
- `media.list` reads the workspace media library with its filters and paging; `media.upload`
  sends files as multipart into it.

## 0.6.0

### Removed

- **Breaking:** `BlogSettings.autoPublish` and `UpdateBlogSettingsInput.autoPublish` are removed. Nothing
  publishes without approval: a draft goes to `in_review` through `submitArticle` first.

### Added

- `blog.suggestSeeds` proposes about 10 search terms from the blog goal and topics (`ai`
  scope, `402` on an empty balance); pass `seeds` to refine them and `prompt` to steer.
- `blog.submitArticle` moves a draft, failed or rejected article to `in_review` (`posts`
  scope, `409` from any other state). `publishArticle` and setting `publishAt` now need an
  article in review, so a draft answers `409` until it is submitted.
- `BlogSettings` carries `goal`, `focus_topics`, `avoid_topics` and `plan_run` (the last
  keyword research run); `UpdateBlogSettingsInput` takes `goal`, `focusTopics` and
  `avoidTopics`. `BlogKeyword` carries `fit_reason`, and `BlogArticleStatus` gains
  `in_review`. `planKeywords` no longer fills the calendar: setting a keyword to `planned`
  picks it, and `review_hold_days` is how many days before its date it starts being written.
- `blog` resource: `getSettings`, `updateSettings` (returns `website_secret` once, when
  `websiteUrl` is first set), `rotateWebsiteSecret`, `testWebsite`, `listKeywords`,
  `planKeywords`, `addKeyword`, `updateKeyword`, `deleteKeyword`, `listArticles`,
  `requestArticle`, `getArticle`, `updateArticle`, `regenerateArticle`, `publishArticle`,
  `rejectArticle` and `deleteArticle`. Reads and keyword edits need `posts`; planning,
  requesting and regenerating spend credits and need `ai`; publishing needs `publish`.
  An empty balance answers `402` with `upgrade_url` on `err.body`; publishing with no
  target answers `409 no_target`. Blog responses are typed in the API's snake_case
  (`cadence_per_week`, `body_markdown`, `featured_image.media_id`); inputs stay camelCase,
  and the workspace travels as `workspace_id` on the query string.
- `verifyWebhook(rawBody, headers, secret)` (also `webhooks.verify`) at the package root
  verifies any FoPost webhook delivery over the raw bytes and returns its
  `{ event, data, timestamp }` envelope, with `ArticlePublishedPayload` typing the
  `article.published` event. The chat adapter now verifies through the same code.
- `media.limits(workspaceId?)` reads `GET /v1/media/limits`: the per-file ceiling the
  account may upload (`maxFileBytes`), what set it, the next tier, the multipart ceiling
  and the allowed types, as `UploadLimits`.
- `posts.create` and `posts.update` take `files`. Files within the multipart ceiling go in
  one `multipart/form-data` request (`post` JSON field plus `files` parts); larger files
  go through `media.uploadDirect` and are attached to the first content block by url.
- `PresignUploadInput` and `DirectUploadInput` accept `folderId`, `origin`, `brandRole`,
  `brandVoiceId` and `personConsent`; `PresignedUpload` carries `maxFileBytes`.
- `Post.content` is typed, so a fetched post exposes its blocks.

- `InboxItem.moderationStatus` carries the platform's own state for a comment
  (`published`, `held`, `spam`, `rejected`), and `InboxAccount.reconnectRequired`
  flags an account connected before the inbox asked for a permission it needs.
- `DiscordChannel.can_post` says whether the bot may actually post in a channel; a
  channel permission in Discord can shut it out even though the server allows it.
  `switchDiscordChannel` answers `409 channel_not_writable` for such a channel.
- `accounts.listDiscordChannels`, `switchDiscordChannel`, `getDiscordIdentity` and
  `updateDiscordIdentity` read and change where a Discord bot connection posts and the
  nickname and avatar it wears.
- `accounts.listDiscordPins`, `deleteDiscordMessage`, `pinDiscordMessage`,
  `unpinDiscordMessage`, `crosspostDiscordMessage`, `createDiscordThread` and
  `sendDiscordDm` act on messages in the connected channel; these also need the
  `publish` scope.
- `accounts.listDiscordEvents`, `getDiscordEvent`, `createDiscordEvent`,
  `updateDiscordEvent` and `deleteDiscordEvent` manage the server's scheduled events.
- `accounts.listDiscordMembers`, `getDiscordMember`, `listDiscordRoles`,
  `createDiscordRole`, `updateDiscordRole`, `deleteDiscordRole`, `addDiscordMemberRole`
  and `removeDiscordMemberRole` manage the server's roster and roles. A Discord
  connection made with a webhook answers `409 webhook_connection` on all of them.
- `knowledge` resource for the workspace knowledge base: `list`, `create`, `update`,
  `delete`, `sync` and `search`. A source is an FAQ, a note, a URL on your own site or
  a plain-text/CSV media item; `search` returns the passages closest to a question, and
  is what grounds a drafted inbox reply in your own answers. Needs the `inbox` scope.
- `broadcasts` namespace: one message into every conversation the workspace already has
  with a segment of its contacts. `list`, `get`, `create`, `update`, `delete`, `send`,
  `cancel`, and `recipients`. Reading needs the `inbox` scope; `send` and `cancel` also
  need `publish`.
- `sequences` namespace: a series of messages on a delay. `list`, `get`, `create`,
  `update`, `delete`, `enroll`, `unenroll`, and `enrollments`. `enroll` and `unenroll`
  need `publish` as well as `inbox`.
- Both honour each network's messaging window server-side. Messenger and Instagram take a
  business-initiated message only within 24 hours of the contact's last one, so recipients
  outside it come back `skipped` with `skip_reason: 'window_closed'` and nothing is
  attempted — the number sent is often lower than the audience.

- `contacts` namespace: the people behind the inbox. `list`, `get`, `create`, `update`,
  `delete`, `conversations` (the threads one person appears in), `import` (CSV), and
  `listFields`/`createField`/`updateField`/`deleteField` for the custom columns a
  workspace keeps. All need the `inbox` scope.
- `contacts.conversationAnalytics` reads `/v1/analytics/inbox/conversations`: volume and
  median reply time per thread. Needs the `analytics` scope.
- `@fopost/sdk/chat-adapter`, a send/receive interface over the inbox for chatbot
  frameworks. `createChatAdapter({ client })` gives `receive`, `receiveOne`, `send`,
  `typing` and `markRead`, plus `parseWebhook` and `verifyWebhook`, which verify an
  `inbox.message_received` delivery (timestamped signature preferred, compatibility
  signature accepted) and turn it into a `ChatMessage`. Sending needs `publish`.

- `ads.google` wraps the Google Ads surface: keywords and keyword ideas, search terms,
  bid strategies, ad schedule, negative keyword lists, assets, Performance Max asset
  groups, Local Services leads, conversions, and `query` for a raw GAQL read. Changes
  need the `publish` scope as well as `ads`.
- `ads.authorizeGoogle` starts a Google Ads connection.
- `snapchat` is a recognised `Platform`. Snapchat publishes Stories, Saved Stories and
  Spotlight to a Public Profile, one MP4 per post.
- TikTok Ads runs on the existing `ads` resource. New reads: `tiktokBusinessCenters`,
  `tiktokIdentities` and `sparkPosts`. New writes: `uploadConversions` for offline
  events against a pixel the ad account owns, and `comments`, `replyToComment`,
  `setCommentHidden`, `deleteComment` for the comments on an ad. The three comment
  writes need the `publish` scope as well as `ads`.
- `CreateAdInput.sparkPostId` runs a post already live on the network as a Spark ad,
  and `CreateAdCampaignInput.smartPlus` hands targeting and creative rotation to the
  network. Both need the matching capability from `GET /v1/ads/providers`.

- `accounts.listSlackChannels` and `listSlackMembers` list a Slack account's channels
  and workspace members; a member's `id` is the handle for `inbox.startConversation`.
- `accounts.getSlackIdentity` and `updateSlackIdentity` read and set the name and icon
  a Slack account posts under. All need the `accounts` scope.
- `whatsapp` resource for a WhatsApp Business connection: the business profile
  (`getProfile`, `updateProfile`, `requestDisplayName`, `setUsername`), message templates
  including the platform's own library (`listTemplates`, `createTemplate`,
  `importTemplate`, …), groups, blocking, commerce settings and flows
  (`createFlow`, `uploadFlowJson`, `publishFlow`, `listFlowResponses`, …), plus
  `getAccountEvents`. All need the `accounts` scope.
- `whatsapp.createSandboxSession` and `listSandboxSessions` invite a tester to the
  platform-owned WhatsApp test number. Inviting sends a template, so it needs the
  `publish` scope.
- `'whatsapp'` on the `Platform` union.
- Meta messaging settings on `accounts`: `getIceBreakers`, `setIceBreakers` and
  `deleteIceBreakers` (Facebook Pages and Instagram), plus `getPersistentMenu`,
  `setPersistentMenu`, `deletePersistentMenu`, `getGreeting`, `setGreeting` and
  `deleteGreeting` (Facebook Pages). Networks without a field answer 400.
- `accounts.getWebhookSubscription` reports whether the network is still delivering
  events for an account, and `resubscribeWebhook` puts a lapsed subscription back.
- `inbox.handover` passes a Messenger thread to another Meta app, or takes it back
  when no `appId` is given. Needs `inbox` and `publish`.
- `googleBusiness` namespace: manage a connected Google Business Profile location —
  the profile (`getLocation`, `updateLocation`), attributes, food menus, services,
  photos (from the media library, JPEG or PNG), place action links, verification,
  performance and search keywords, plus `assign` to hand the location to another
  workspace. Reads need the `accounts` scope, writes `publish` as well. Every method
  raises a 503 `configuration_error` until Google grants the deployment Business
  Profile API access.
- Array query values now repeat the parameter, which is how `getPerformance` sends
  `daily_metrics`.
- Per-network extras on `accounts`, all under the `accounts` scope:
  - Pinterest: `listPinterestBoards`, `createPinterestBoard`. A board id travels as
    the `board_id` platform setting.
  - YouTube: `listYouTubePlaylists`, `createYouTubePlaylist`,
    `setDefaultYouTubePlaylist`, `listYouTubeCaptions`, `uploadYouTubeCaptions`,
    `readYouTubeTranscript`.
  - Bluesky: `getBlueskyLanguages` and `setBlueskyLanguages`, the default post
    languages for a connection.
  - TikTok: `getTikTokCreatorInfo`, the switches TikTok enforces at publish time;
    `searchTikTokMusic` and `searchTikTokLocations`, whose ids travel as the
    `music_id` and `location_id` platform settings; and `lookupTikTokVideo`, which
    resolves a share link to one of the account's own videos for repurposing.
  - Instagram: `searchInstagramAudio`, `getInstagramPublishingLimit`,
    `listInstagramStories`, `getInstagramStoryInsights`.
  - LinkedIn: `searchLinkedInMentions`, which returns the `annotation` to paste into
    a post for LinkedIn to render a link.
- `accounts.platformMetrics` reads the numbers only an account's own network reports,
  keyed by the platform's own metric names — ad-break earnings, story taps, a retention
  curve, the search terms behind a listing. Needs the `analytics` scope; a network whose
  metric access has not been granted yet answers `503 platform_metrics_unavailable`.
- LinkedIn is a second ad network behind the same `ads` methods. `ads.providers()`
  lists the networks a deployment knows, with `capabilities`, `targetingFacets` and
  `trackingMacros`, and `ads.authorize(provider, input)` starts any of their logins.
- `AdTargeting.facets` carries the facets a network defines for itself, keyed by the
  `TargetingSearchType` they were found with — `job_title`, `company_size`,
  `industry` and the rest of the B2B set.
- Audiences: the `COMPANY_LIST` and `ENGAGEMENT` subtypes, plus
  `ads.addAudienceCompanies` to add rows to a company list.
- Forecasts: `ads.bidPricing` and `ads.supplyForecast`.
- Conversions: `ads.conversionRules`, `createConversionRule`, `getConversionRule`,
  `updateConversionRule`, `deleteConversionRule`, `attachConversionRule`,
  `detachConversionRule`, `conversionMetrics` and `sendConversionEvents`.
- `accounts.listRedditSubreddits`, `listRedditSubredditRules`, `listRedditFlairs` and
  `setRedditDefaultSubreddit` cover a Reddit account's destinations: the subreddits it
  is in, a subreddit's rules and post flairs, and where posts go when one names no
  subreddit. They need the `accounts` scope, and an account connected before those
  permissions were asked for answers `409 reconnect_required`.
- `validate.subreddit` asks whether a subreddit exists and takes a post from an
  account, before a post exists. Needs the `posts` scope.
- `inbox.vote` votes an item up or down where the network ranks by votes (Reddit), or
  takes an earlier vote back with `none`. Needs `inbox` and `publish`.
- `Account.reconnectRequired` and the inbox item's `vote` and `canVote` are new on the
  existing shapes.
- `blogs` reaches content a connected site already owns, by the platform's own ids:
  `listBlogs`, `listArticles`, `getArticle`, `createArticle`, `updateArticle`,
  `deleteArticle`, plus `listProducts` and `updateProduct` for a Shopify store.
  `updateArticle` changes the live article in place and never creates a second post.
  Reads need the `posts` scope; the writes need `publish` as well.
- Campaign tree on `ads`, by Meta id and `connectionId`: `accountTree`, and create,
  get, update, delete and duplicate for campaigns (`createCampaign`…), ad sets
  (`createAdSet`…) and ads inside an ad set (`createNetworkAd`…), plus
  `bulkSetStatus`. Changes need the `publish` scope as well as `ads`.
- Creatives: `creatives`, `createCreative` (image, video or carousel, with a call to
  action and URL tags), `getCreative`, `deleteCreative`.
- Audiences: `getAudience`, `updateAudience`, `deleteAudience`, `addAudienceUsers`.
- `estimateReach`, `insights` for any Meta object and `adInsights` for a FoPost ad,
  with a date range, an optional breakdown and a daily timeline.
- Lead forms and the leads feed: `getLeadForm`, `archiveLeadForm`, `leadsFeed`
  (pass `nextCursor` back as `cursor`), `leadPages`, `subscribeLeadPage`,
  `unsubscribeLeadPage`.
- `ads.create` takes `urlTags`; `Ad.creative` carries it.
- `accounts.createTelegramConnectCode` mints a one-time code; sending
  `/connect <code>` to the bot in a chat connects that chat.
  `accounts.getTelegramConnectStatus` reports the outcome.
- `accounts.getTelegramBotCommands`, `setTelegramBotCommands` and
  `deleteTelegramBotCommands` manage the bot's command menu in a connected chat.
  All need the `accounts` scope.

### Changed

- Direct uploads are no longer documented as capped at 50 MB; the ceiling is the
  account's `maxFileBytes`, and an oversize file is a `413 file_too_large` whose body
  carries `max_file_bytes`, `file_bytes` and `upgrade_url`.

### Fixed

- A `204` response no longer throws `Unexpected response`; it resolves to `undefined`.

### Deprecated

- `ads.authorizeMeta` — use `ads.authorize('meta', input)`. It still works.

## 0.5.0

### Added

- `inbox.like`, `unlike`, `pin`, `unpin` and `react` act on an item on the platform,
  `inbox.editComment` edits our own comment, `inbox.startConversation` opens a DM by
  handle or answers a comment privately, and `inbox.setTyping` shows or clears the
  typing indicator. All need the `publish` scope.
- `inbox.reply` takes `mediaIds` and `quickReplies`; `text` may be omitted when
  `mediaIds` is given.
- Inbox items carry `liked`, `pinned`, `reaction`, `editedAt` and the `canLike`,
  `canPin`, `canEdit`, `canReact`, `canSendMedia`, `canQuickReply` and
  `canPrivateReply` flags. Inbox accounts carry `canStartConversation`.

### Changed

- `inbox.delete` also deletes our own replies, which needs the `publish` scope.

## 0.4.0

### Added

- `fopost.media`: direct uploads. `presign` signs a PUT for one file, `complete`
  turns the staged object into a library item, and `uploadDirect` does all
  three steps. Needs the `posts` scope.
- `fopost.validate`: the preflight checks for content that is not a post yet.
  `post` (issues and signals per platform), `length` (counted length against
  each platform limit) and `media` (the upload checks on a file by URL, without
  storing it). Needs the `posts` scope.
- `fopost.accountGroups`: named sets of accounts. `list`, `get`, `create`,
  `update` (rename), `delete` and `setMembers`. Needs the `accounts` scope.
- `accounts.update` renames an account (`displayName: null` restores the
  platform name) and `accounts.move` moves one to another workspace you own.
  `accounts.list` takes a `groupId` filter, and accounts carry `platformName`.
- `posts.create` takes `accountGroupId`, merged with `accounts`; `accounts` may
  be omitted when a group is given.

## 0.3.0

### Added

- `fopost.inbox`: comments, mentions and DMs across connected accounts. List,
  thread and conversation views, reply, state changes, hide, unhide, delete, a
  manual refresh, and the replies awaiting approval. Needs the `inbox` scope.
- `fopost.ads`: Meta Ads. Connections and sources, boost a published post,
  create an ad, pause, resume, refresh and delete, plus audiences, targeting
  search and Instant Form leads. Needs the `ads` scope; boost, create,
  setStatus and delete also need `publish`.

## 0.2.3

### Fixed

- **Every request 404'd.** The SDK sent requests to `/api/v1/...`, but the FoPost
  API serves its routes at `/v1/...` on `https://api.fopost.com`, so every call
  made by 0.2.x hit a path that does not exist. All 20 request paths now target
  `/v1`. Upgrade from any earlier 0.2.x release — no code change is needed on
  your side, and a custom `baseUrl` still stays host-only.

### Added

- A regression test asserting every request path starts with `/v1/` and never
  contains `/api/v1/`, plus a CI workflow running typecheck, tests, and build.
