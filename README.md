# ScrapingRabbit examples

One small, runnable example for every endpoint of the [ScrapingRabbit API](https://scrapingrabbit.com/docs), in curl, Node and Python. Each folder under `examples/` holds `curl.sh`, `example.mjs` and `example.py`. They all do the same thing: send the request with the endpoint's documented sample input, stop on an error, and print the data.

The examples are generated from the API's own [OpenAPI file](https://scrapingrabbit.com/openapi.json), so the paths, parameters and sample inputs match the live API.

## Run one

Sign in at [scrapingrabbit.com/login](https://scrapingrabbit.com/login). A new account gets 1,000 free credits and a first API key, shown once on the dashboard. Keys start with `sr_live_`.

```bash
export SCRAPINGRABBIT_API_KEY=sr_live_your_key

sh examples/walmart-autocomplete/curl.sh
node examples/walmart-autocomplete/example.mjs        # Node 18 or newer
python3 examples/walmart-autocomplete/example.py      # needs: pip install requests
```

A call costs the credits listed below. You pay only for successful calls. Failed calls are free, and so is a 404 (not found). A successful call with an empty result, such as a profile without posts, is charged like any other.

## Small programs

Finished scripts that do one job, each in its own repository:

- [google-ads-transparency-scraper](https://github.com/scrapingrabbit/google-ads-transparency-scraper): save the Google ads of a company or website as CSV, and see which ones are new.
- [forex-factory-calendar-history](https://github.com/scrapingrabbit/forex-factory-calendar-history): save the Forex Factory economic calendar since 2007 as one CSV: actual, forecast, previous and release time.

## n8n workflows

Import the file in n8n. They use only nodes that come with n8n. Setup steps are in [n8n/README.md](n8n/README.md).

- [New transcripts from a YouTube channel](n8n/new-channel-transcripts.json): every day, the transcript of each new video, each video paid once.
- [Local businesses from Google Maps in a table](n8n/local-businesses-to-table.json): every week, the businesses of your searches with phone and website, each saved once.

## Endpoints

<!-- endpoints:start -->
| Endpoint | What it does | Credits | Sample input |
| --- | --- | --- | --- |
| [`/account/credits`](examples/account-credits) | Credit balance | free | none |
| [`/airbnb/listing`](examples/airbnb-listing) | Airbnb Listing API | 10 | `listing_id=1117637038297971773` |
| [`/airbnb/reviews`](examples/airbnb-reviews) | Airbnb Reviews API | 10 | `listing_id=1117637038297971773` |
| [`/airbnb/search`](examples/airbnb-search) | Airbnb Search API | 10 | `location=Lisbon, Portugal` |
| [`/amazon/autocomplete`](examples/amazon-autocomplete) | Amazon Autocomplete API | 10 | `query=wireless mouse` |
| [`/amazon/bestsellers`](examples/amazon-bestsellers) | Amazon Best Sellers API | 10 | `category_id=electronics` |
| [`/amazon/offers`](examples/amazon-offers) | Amazon Offers API | 10 | `asin=0735211299` |
| [`/amazon/products`](examples/amazon-products) | Amazon Product API | 20 | `url=https://www.amazon.com/dp/0735211299` |
| [`/amazon/search`](examples/amazon-search) | Amazon Product Search API | 20 | `query=wireless mouse` |
| [`/apple-music/album`](examples/apple-music-album) | Apple Music Album API | 10 | `url=https://music.apple.com/us/album/random-access-memories/617154241` |
| [`/apple-music/artist`](examples/apple-music-artist) | Apple Music Artist API | 10 | `url=https://music.apple.com/us/artist/daft-punk/5468295` |
| [`/apple-music/search`](examples/apple-music-search) | Apple Music Search API | 10 | `query=daft punk` |
| [`/apple-music/track`](examples/apple-music-track) | Apple Music Track API | 10 | `url=https://music.apple.com/us/album/get-lucky-feat-pharrell-williams-nile-rodgers/617154241?i=617154366` |
| [`/apple/product`](examples/apple-product) | App Store App API | 10 | `product_id=534220544` |
| [`/apple/reviews`](examples/apple-reviews) | App Store Reviews API | 10 | `product_id=1232780281` |
| [`/apple/search`](examples/apple-search) | App Store Search API | 10 | `query=notion` |
| [`/autoscout24/listing`](examples/autoscout24-listing) | AutoScout24 Listing API | 10 | `url=https://www.autoscout24.com/offers/porsche-959-gasoline-silver-cat_ma57mo15743-4c9de605-d418-4f9b-9ca2-e30a916d62b6` |
| [`/autoscout24/search`](examples/autoscout24-search) | AutoScout24 Search API | 10 | `make=bmw` |
| [`/bilibili/popular`](examples/bilibili-popular) | Bilibili Popular Videos API | 10 | none |
| [`/bilibili/search`](examples/bilibili-search) | Bilibili Video Search API | 10 | `query=lofi` |
| [`/bilibili/video`](examples/bilibili-video) | Bilibili Video API | 10 | `video=BV17x411w7KC` |
| [`/bluesky/feed/posts`](examples/bluesky-feed-posts) | Bluesky Custom Feed API | 10 | `url=https://bsky.app/profile/bsky.app/feed/whats-hot` |
| [`/bluesky/feeds/popular`](examples/bluesky-feeds-popular) | Bluesky Popular Feeds API | 10 | none |
| [`/bluesky/post`](examples/bluesky-post) | Bluesky Post API | 10 | `url=https://bsky.app/profile/bsky.app/post/3l6oveex3ii2l` |
| [`/bluesky/post/likes`](examples/bluesky-post-likes) | Bluesky Likes API | 10 | `url=https://bsky.app/profile/bsky.app/post/3l6oveex3ii2l` |
| [`/bluesky/post/quotes`](examples/bluesky-post-quotes) | Bluesky Quote Posts API | 10 | `url=https://bsky.app/profile/bsky.app/post/3l6oveex3ii2l` |
| [`/bluesky/post/reposts`](examples/bluesky-post-reposts) | Bluesky Reposts API | 10 | `url=https://bsky.app/profile/bsky.app/post/3l6oveex3ii2l` |
| [`/bluesky/posts`](examples/bluesky-posts) | Bluesky Posts API | 10 | `handle=bsky.app` |
| [`/bluesky/profile`](examples/bluesky-profile) | Bluesky Profile API | 10 | `handle=bsky.app` |
| [`/bluesky/search`](examples/bluesky-search) | Bluesky Search API | 10 | `query=openai` |
| [`/bluesky/search/users`](examples/bluesky-search-users) | Bluesky User Search API | 10 | `query=news` |
| [`/bluesky/trending`](examples/bluesky-trending) | Bluesky Trending Topics API | 10 | none |
| [`/cosmos/collection`](examples/cosmos-collection) | Cosmos Collection API | 10 | `url=https://www.cosmos.so/cosmos/gift-selects` |
| [`/cosmos/collection-posts`](examples/cosmos-collection-posts) | Cosmos Collection Posts API | 10 | `url=https://www.cosmos.so/cosmos/gift-selects` |
| [`/cosmos/post`](examples/cosmos-post) | Cosmos Post API | 10 | `url=https://www.cosmos.so/e/2025505025` |
| [`/cosmos/profile`](examples/cosmos-profile) | Cosmos Profile API | 10 | `handle=cosmos` |
| [`/cosmos/search`](examples/cosmos-search) | Cosmos Search API | 10 | `query=architecture` |
| [`/cosmos/user-collections`](examples/cosmos-user-collections) | Cosmos User Collections API | 10 | `handle=cosmos` |
| [`/cosmos/user-posts`](examples/cosmos-user-posts) | Cosmos User Posts API | 10 | `handle=cosmos` |
| [`/dailymotion/search`](examples/dailymotion-search) | Dailymotion Video Search API | 10 | `query=cats` |
| [`/dailymotion/user`](examples/dailymotion-user) | Dailymotion Channel API | 10 | `username=france24` |
| [`/dailymotion/video`](examples/dailymotion-video) | Dailymotion Video API | 10 | `id=xa3xhrg` |
| [`/deezer/album`](examples/deezer-album) | Deezer Album API | 10 | `id=302127` |
| [`/deezer/artist`](examples/deezer-artist) | Deezer Artist API | 10 | `id=27` |
| [`/deezer/search`](examples/deezer-search) | Deezer Search API | 10 | `query=daft punk` |
| [`/deezer/track`](examples/deezer-track) | Deezer Track API | 10 | `id=3135556` |
| [`/email/verify`](examples/email-verify) | Email Verification API | 10 | `email=hello@scrapingrabbit.com` |
| [`/facebook/ad-library/ad`](examples/facebook-ad-library-ad) | Facebook Ad Library Ad API | 10 | `id=1016451784037642` |
| [`/facebook/ad-library/companies`](examples/facebook-ad-library-companies) | Facebook Ad Library Advertiser Search API | 10 | `query=nike` |
| [`/facebook/ad-library/search`](examples/facebook-ad-library-search) | Facebook Ad Library Search API | 10 | `query=nike` |
| [`/facebook/marketplace/item`](examples/facebook-marketplace-item) | Facebook Marketplace Listing API | 10 | `id=1392062299542603` |
| [`/facebook/marketplace/search`](examples/facebook-marketplace-search) | Facebook Marketplace Search API | 10 | `query=bike` |
| [`/facebook/profile`](examples/facebook-profile) | Facebook Page Profile API | 10 | `username=NASA` |
| [`/facebook/transcript`](examples/facebook-transcript) | Facebook Video Transcript API | 10 | `url=https://www.facebook.com/BBCNewsStories/videos/2728392407434888/` |
| [`/forexfactory/calendar`](examples/forexfactory-calendar) | Forex Factory Calendar API | 10 | none |
| [`/github/contributions`](examples/github-contributions) | GitHub Contributions API | 10 | `username=torvalds` |
| [`/github/trending`](examples/github-trending) | GitHub Trending Repositories API | 10 | none |
| [`/github/trending/developers`](examples/github-trending-developers) | GitHub Trending Developers API | 10 | none |
| [`/google/ads-transparency/ad`](examples/google-ads-transparency-ad) | Google Ads Transparency Ad API | 10 | `advertiser_id=AR16735076323512287233`, `creative_id=CR08484288644310368257` |
| [`/google/ads-transparency/ads`](examples/google-ads-transparency-ads) | Google Ads Transparency Ads API | 10 | `domain=nike.com` |
| [`/google/ads-transparency/advertisers`](examples/google-ads-transparency-advertisers) | Google Ads Transparency Advertisers API | 10 | `query=nike` |
| [`/google/ai-overview`](examples/google-ai-overview) | Google AI Overview API | 25 | `query=how does caffeine work` |
| [`/google/autocomplete`](examples/google-autocomplete) | Google Autocomplete API | 10 | `query=youtube transcript` |
| [`/google/books`](examples/google-books) | Google Books Search API | 25 | `query=dune` |
| [`/google/finance`](examples/google-finance) | Google Finance API | 20 | `ticker=MSFT:NASDAQ` |
| [`/google/flights`](examples/google-flights) | Google Flights API | 20 | `departure_id=JFK`, `arrival_id=LAX`, `outbound_date=2027-06-15` |
| [`/google/gemini`](examples/google-gemini) | Google Gemini API | 10 | `prompt=What is the tallest mountain in Africa?` |
| [`/google/goto`](examples/google-goto) | Google Link Resolver API | 10 | `url=https://www.google.com/url?q=https://example.com/` |
| [`/google/hotels`](examples/google-hotels) | Google Hotels API | 20 | `query=Paris`, `check_in_date=2027-06-15`, `check_out_date=2027-06-22` |
| [`/google/images`](examples/google-images) | Google Images API | 25 | `query=running shoes` |
| [`/google/maps`](examples/google-maps) | Google Maps Search API | 10 | `query=coffee in austin tx` |
| [`/google/maps/leads`](examples/google-maps-leads) | Google Maps Leads API | 25 | `query=dentists in austin tx` |
| [`/google/maps/photos`](examples/google-maps-photos) | Google Maps Photos API | 10 | `data_id=0x89c259a61c75684f:0x79d31adb123348d2` |
| [`/google/maps/place`](examples/google-maps-place) | Google Maps Place API | 10 | `query=Blue Bottle Coffee Hayes Valley San Francisco` |
| [`/google/maps/reviews`](examples/google-maps-reviews) | Google Maps Reviews API | 10 | `data_id=0x89c259a61c75684f:0x79d31adb123348d2` |
| [`/google/news`](examples/google-news) | Google News API | 10 | `query=openai` |
| [`/google/patents`](examples/google-patents) | Google Patents Search API | 10 | `query=drone delivery` |
| [`/google/patents/details`](examples/google-patents-details) | Google Patent Details API | 10 | `patent_id=US10000000B2` |
| [`/google/play/app`](examples/google-play-app) | Google Play App API | 20 | `app_id=com.whatsapp` |
| [`/google/play/charts`](examples/google-play-charts) | Google Play Top Charts API | 10 | none |
| [`/google/play/reviews`](examples/google-play-reviews) | Google Play Reviews API | 10 | `app_id=com.whatsapp` |
| [`/google/play/search`](examples/google-play-search) | Google Play Search API | 20 | `query=notes` |
| [`/google/scholar/author`](examples/google-scholar-author) | Google Scholar Author API | 10 | `author_id=JicYPdAAAAAJ` |
| [`/google/search`](examples/google-search) | Google Search API | 25 | `query=best running shoes` |
| [`/google/search/light`](examples/google-search-light) | Google Search Light API | 25 | `query=running shoes` |
| [`/google/shorts`](examples/google-shorts) | Google Short Videos API | 25 | `query=running tips` |
| [`/google/trends`](examples/google-trends) | Google Trends API | 10 | `query=chatgpt` |
| [`/google/trends/autocomplete`](examples/google-trends-autocomplete) | Google Trends Autocomplete API | 10 | `query=openai` |
| [`/homedepot/product`](examples/homedepot-product) | Home Depot Product API | 10 | `id=325479354` |
| [`/homedepot/search`](examples/homedepot-search) | Home Depot Search API | 10 | `query=cordless drill` |
| [`/idealista/search`](examples/idealista-search) | Idealista Search API | 10 | `location=madrid-madrid` |
| [`/instagram/comments`](examples/instagram-comments) | Instagram Comments API | 10 | `url=https://www.instagram.com/p/Df147tCiAyB/` |
| [`/instagram/engagement`](examples/instagram-engagement) | Instagram Engagement Rate API | 10 | `username=natgeo` |
| [`/instagram/explore`](examples/instagram-explore) | Instagram Explore API | 10 | none |
| [`/instagram/hashtag`](examples/instagram-hashtag) | Instagram Hashtag API | 10 | `tag=travel` |
| [`/instagram/highlights`](examples/instagram-highlights) | Instagram Highlights API | 10 | `username=nasa` |
| [`/instagram/location`](examples/instagram-location) | Instagram Location API | 10 | `location_id=212988663` |
| [`/instagram/posts`](examples/instagram-posts) | Instagram Posts API | 10 | `username=natgeo` |
| [`/instagram/profile`](examples/instagram-profile) | Instagram Profile API | 10 | `username=nasa` |
| [`/instagram/profile/embed`](examples/instagram-profile-embed) | Instagram Profile Embed API | 10 | `username=natgeo` |
| [`/instagram/profile/id`](examples/instagram-profile-id) | Instagram Profile by ID API | 10 | `id=528817151` |
| [`/instagram/reels`](examples/instagram-reels) | Instagram Reels API | 10 | `username=natgeo` |
| [`/instagram/reels/trending`](examples/instagram-reels-trending) | Instagram Trending Reels API | 100 | none |
| [`/instagram/username/check`](examples/instagram-username-check) | Instagram Username Availability API | 10 | `username=nasa` |
| [`/investing/economic-calendar`](examples/investing-economic-calendar) | Investing.com Economic Calendar API | 10 | none |
| [`/kick/channel`](examples/kick-channel) | Kick Channel API | 10 | `channel=xqc` |
| [`/kick/clip`](examples/kick-clip) | Kick Clip API | 10 | `clip=clip_01HENP2EGF195T4FFNH472YEEK` |
| [`/kick/clips`](examples/kick-clips) | Kick Clips API | 10 | `channel=xqc` |
| [`/kick/videos`](examples/kick-videos) | Kick Past Broadcasts API | 10 | `channel=xqc` |
| [`/kleinanzeigen/search`](examples/kleinanzeigen-search) | Kleinanzeigen Search API | 10 | `query=iphone` |
| [`/kwai/post`](examples/kwai-post) | Kwai Post API | 10 | `url=https://www.kwai.com/@flamengo/video/5214192579518315822` |
| [`/kwai/posts`](examples/kwai-posts) | Kwai Posts API | 10 | `username=flamengo` |
| [`/kwai/profile`](examples/kwai-profile) | Kwai Profile API | 10 | `username=flamengo` |
| [`/linkedin/ad-library/search`](examples/linkedin-ad-library-search) | LinkedIn Ad Library Search API | 10 | `company=microsoft` |
| [`/linkedin/company`](examples/linkedin-company) | LinkedIn Company API | 10 | `company=microsoft` |
| [`/linkedin/jobs`](examples/linkedin-jobs) | LinkedIn Jobs Search API | 10 | `keywords=python developer` |
| [`/linkedin/profile`](examples/linkedin-profile) | LinkedIn Profile API | 10 | `url=https://www.linkedin.com/in/williamhgates` |
| [`/linkedin/search/posts`](examples/linkedin-search-posts) | LinkedIn Post Search API | 40 | `query=kubernetes` |
| [`/linkedin/url`](examples/linkedin-url) | LinkedIn URL API | 10 | `url=https://www.linkedin.com/company/google` |
| [`/linkinbio`](examples/linkinbio) | Link in Bio API | 10 | `url=https://linktr.ee/selenagomez` |
| [`/olx/offer`](examples/olx-offer) | OLX Offer API | 10 | `id=1115083548` |
| [`/olx/search`](examples/olx-search) | OLX Search API | 10 | `query=iphone` |
| [`/pinterest/board`](examples/pinterest-board) | Pinterest Board API | 10 | `url=https://www.pinterest.com/pinterest/trending-fashion-gifts-on-sale/` |
| [`/pinterest/boards`](examples/pinterest-boards) | Pinterest Boards API | 10 | `username=pinterest` |
| [`/pinterest/pin`](examples/pinterest-pin) | Pinterest Pin API | 10 | `url=https://www.pinterest.com/pin/99360735500167749/` |
| [`/pinterest/profile`](examples/pinterest-profile) | Pinterest Profile API | 10 | `username=pinterest` |
| [`/pinterest/search`](examples/pinterest-search) | Pinterest Search API | 10 | `query=cats` |
| [`/pinterest/topic`](examples/pinterest-topic) | Pinterest Topic API | 10 | `url=https://www.pinterest.com/ideas/cats/925056443165/` |
| [`/pinterest/user-pins`](examples/pinterest-user-pins) | Pinterest User Pins API | 10 | `username=pinterest` |
| [`/rumble/channel`](examples/rumble-channel) | Rumble Channel API | 10 | `url=https://rumble.com/c/BenShapiro` |
| [`/rumble/comments`](examples/rumble-comments) | Rumble Comments API | 10 | `url=https://rumble.com/v7jgoke-peace-draws-near-ss28.html` |
| [`/rumble/search`](examples/rumble-search) | Rumble Video Search API | 10 | `query=bitcoin` |
| [`/rumble/video`](examples/rumble-video) | Rumble Video API | 10 | `url=https://rumble.com/v7jflpq-never-bet-against-america-warren-buffetts-final-lesson.html` |
| [`/scholar/papers/author`](examples/scholar-papers-author) | Researcher Profile API | 10 | `id=A5103024730` |
| [`/scholar/papers/author/search`](examples/scholar-papers-author-search) | Researcher Search API | 10 | `query=geoffrey hinton` |
| [`/scholar/papers/paper`](examples/scholar-papers-paper) | Research Paper Details API | 10 | `id=W2626778328` |
| [`/scholar/papers/search`](examples/scholar-papers-search) | Research Paper Search API | 10 | `query=graph neural networks` |
| [`/scrape/crawl`](examples/scrape-crawl) | Website Crawler API | 15 | `url=https://books.toscrape.com/` |
| [`/scrape/extract`](examples/scrape-extract) | Web Data Extraction API | 10 | `url=https://books.toscrape.com/`, `schema={"title":"title","books":{"selector":"article.product_pod h3 a","attr":"title","multiple":true}}` |
| [`/scrape/url`](examples/scrape-url) | Web Scraping API | 10 | `url=https://quotes.toscrape.com/` |
| [`/search/baidu`](examples/search-baidu) | Baidu Search API | 20 | `query=人工智能` |
| [`/search/duckduckgo/news`](examples/search-duckduckgo-news) | DuckDuckGo News API | 10 | `query=tesla` |
| [`/search/duckduckgo/videos`](examples/search-duckduckgo-videos) | DuckDuckGo Videos API | 10 | `query=lofi music` |
| [`/search/naver`](examples/search-naver) | Naver Search API | 10 | `query=삼성전자` |
| [`/search/yahoo`](examples/search-yahoo) | Yahoo Search API | 10 | `query=web scraping api` |
| [`/seo/domain-age`](examples/seo-domain-age) | Domain Age API | 10 | `domain=example.com` |
| [`/seo/domain-authority`](examples/seo-domain-authority) | Domain Authority API | 10 | `domain=example.com` |
| [`/seo/website-traffic`](examples/seo-website-traffic) | Website Traffic API | 10 | `domain=github.com` |
| [`/shopify/collections`](examples/shopify-collections) | Shopify Store Collections API | 10 | `store=gymshark.com` |
| [`/shopify/product`](examples/shopify-product) | Shopify Product API | 10 | none |
| [`/shopify/products`](examples/shopify-products) | Shopify Store Products API | 10 | `store=allbirds.com` |
| [`/shopify/store`](examples/shopify-store) | Shopify Store Details API | 10 | `store=allbirds.com` |
| [`/shopify/store/report`](examples/shopify-store-report) | Shopify Store Report API | 20 | `store=allbirds.com` |
| [`/similarweb/similar-sites`](examples/similarweb-similar-sites) | Similar Sites API | 10 | `domain=allbirds.com` |
| [`/similarweb/website`](examples/similarweb-website) | SimilarWeb Website Traffic API | 10 | `domain=nytimes.com` |
| [`/snapchat/profile`](examples/snapchat-profile) | Snapchat Profile API | 10 | `username=nba` |
| [`/snapchat/spotlight`](examples/snapchat-spotlight) | Snapchat Spotlight API | 10 | `url=https://www.snapchat.com/@djkhaled305/spotlight/W7_EDlXWTBiXAEEniNoMPwAAYY3d6dXhramllAaI_6wdgAaI_aMP2AAAAAA` |
| [`/snapchat/spotlight/comments`](examples/snapchat-spotlight-comments) | Snapchat Spotlight Comments API | 10 | `url=https://www.snapchat.com/@djkhaled305/spotlight/W7_EDlXWTBiXAEEniNoMPwAAYY3d6dXhramllAaI_6wdgAaI_aMP2AAAAAA` |
| [`/social-profiles/age-gender`](examples/social-profiles-age-gender) | Age and Gender Detection API | 15 | `url=https://x.com/levelsio` |
| [`/social-profiles/emails`](examples/social-profiles-emails) | Creator Emails API | 10 | `platform=instagram`, `handle=mozilla` |
| [`/soundcloud/artist`](examples/soundcloud-artist) | SoundCloud Artist API | 10 | `url=https://soundcloud.com/flume` |
| [`/soundcloud/track`](examples/soundcloud-track) | SoundCloud Track API | 10 | `url=https://soundcloud.com/flume/never-be-like-you` |
| [`/soundcloud/tracks`](examples/soundcloud-tracks) | SoundCloud Tracks API | 10 | `url=https://soundcloud.com/flume` |
| [`/spotify/album`](examples/spotify-album) | Spotify Album API | 10 | `url=https://open.spotify.com/album/4aawyAB9vmqN3uQ7FjRGTy` |
| [`/spotify/artist`](examples/spotify-artist) | Spotify Artist API | 10 | `url=https://open.spotify.com/artist/06HL4z0CvFAxyc27GXpf02` |
| [`/spotify/episodes`](examples/spotify-episodes) | Spotify Episodes API | 10 | `url=https://open.spotify.com/show/4rOoJ6Egrf8K2IrywzwOMk` |
| [`/spotify/playlist`](examples/spotify-playlist) | Spotify Playlist API | 10 | `url=https://open.spotify.com/playlist/37i9dQZF1DXcBWIGoYBM5M` |
| [`/spotify/podcast`](examples/spotify-podcast) | Spotify Podcast API | 10 | `url=https://open.spotify.com/show/4rOoJ6Egrf8K2IrywzwOMk` |
| [`/spotify/search`](examples/spotify-search) | Spotify Search API | 10 | `query=daft punk` |
| [`/spotify/track`](examples/spotify-track) | Spotify Track API | 10 | `url=https://open.spotify.com/track/4cOdK2wGLETKBW3PvgPWqT` |
| [`/telegram/channel`](examples/telegram-channel) | Telegram Channel API | 10 | `channel=durov` |
| [`/telegram/post`](examples/telegram-post) | Telegram Post API | 10 | `url=https://t.me/durov/400` |
| [`/telegram/posts`](examples/telegram-posts) | Telegram Posts API | 10 | `channel=durov` |
| [`/threads/post`](examples/threads-post) | Threads Post API | 10 | `url=https://www.threads.com/@zuck/post/Dgps-VkkfXs` |
| [`/threads/posts`](examples/threads-posts) | Threads Posts API | 10 | `username=zuck` |
| [`/threads/profile`](examples/threads-profile) | Threads Profile API | 10 | `username=zuck` |
| [`/threads/search`](examples/threads-search) | Threads Search API | 10 | `query=openai` |
| [`/threads/tag`](examples/threads-tag) | Threads Hashtag API | 10 | `tag=photography` |
| [`/threads/user/media`](examples/threads-user-media) | Threads Media API | 10 | `username=zuck` |
| [`/threads/user/replies`](examples/threads-user-replies) | Threads User Replies API | 10 | `username=zuck` |
| [`/tiktok/ads/advertisers`](examples/tiktok-ads-advertisers) | TikTok Ad Library Advertisers API | 10 | `query=nike` |
| [`/tiktok/ads/search`](examples/tiktok-ads-search) | TikTok Ad Library Search API | 10 | none |
| [`/tiktok/collections`](examples/tiktok-collections) | TikTok Collections API | 10 | `username=tiktok` |
| [`/tiktok/comments`](examples/tiktok-comments) | TikTok Comments API | 10 | `video_id=7716662698146073886` |
| [`/tiktok/comments/replies`](examples/tiktok-comments-replies) | TikTok Comment Replies API | 10 | `video_id=7716662698146073886`, `comment_id=7716761056069354254` |
| [`/tiktok/engagement`](examples/tiktok-engagement) | TikTok Engagement Rate API | 10 | `username=zachking` |
| [`/tiktok/hashtag`](examples/tiktok-hashtag) | TikTok Hashtag API | 10 | `hashtag=cooking` |
| [`/tiktok/live`](examples/tiktok-live) | TikTok LIVE API | 10 | `username=khaby.lame` |
| [`/tiktok/playlists`](examples/tiktok-playlists) | TikTok Playlists API | 10 | `username=tiktok` |
| [`/tiktok/profile`](examples/tiktok-profile) | TikTok Profile API | 10 | `username=zachking` |
| [`/tiktok/profile/region`](examples/tiktok-profile-region) | TikTok Profile Region API | 10 | `username=khaby.lame` |
| [`/tiktok/profile/videos`](examples/tiktok-profile-videos) | TikTok Profile Videos API | 10 | `username=nasa` |
| [`/tiktok/search/suggestions`](examples/tiktok-search-suggestions) | TikTok Search Suggestions API | 10 | `query=cooking` |
| [`/tiktok/search/users`](examples/tiktok-search-users) | TikTok User Search API | 10 | `query=nasa` |
| [`/tiktok/search/videos`](examples/tiktok-search-videos) | TikTok Video Search API | 10 | `query=funny cats` |
| [`/tiktok/transcript`](examples/tiktok-transcript) | TikTok Transcript API | 10 | `url=https://www.tiktok.com/@mrbeast/video/7697653789007908126` |
| [`/tiktok/username/check`](examples/tiktok-username-check) | TikTok Username Availability API | 10 | `username=zachking` |
| [`/truthsocial/post`](examples/truthsocial-post) | Truth Social Post API | 10 | `url=https://truthsocial.com/@realDonaldTrump/117776788377315874` |
| [`/truthsocial/posts`](examples/truthsocial-posts) | Truth Social Posts API | 10 | `username=realDonaldTrump` |
| [`/truthsocial/profile`](examples/truthsocial-profile) | Truth Social Profile API | 10 | `username=realDonaldTrump` |
| [`/twitch/categories`](examples/twitch-categories) | Twitch Top Categories API | 10 | none |
| [`/twitch/category`](examples/twitch-category) | Twitch Category Streams API | 10 | `category=Just Chatting` |
| [`/twitch/channel`](examples/twitch-channel) | Twitch Channel API | 10 | `username=shroud` |
| [`/twitch/clip`](examples/twitch-clip) | Twitch Clip API | 10 | `url=https://clips.twitch.tv/WiseOpenCocoaPipeHype-OoAo5bIKBpP69TMP` |
| [`/twitch/clips`](examples/twitch-clips) | Twitch Top Clips API | 10 | `username=xqc` |
| [`/twitch/schedule`](examples/twitch-schedule) | Twitch Schedule API | 10 | `username=shroud` |
| [`/twitch/video`](examples/twitch-video) | Twitch VOD API | 10 | `url=https://www.twitch.tv/videos/2965387318` |
| [`/twitch/videos`](examples/twitch-videos) | Twitch Videos API | 10 | `username=shroud` |
| [`/twitter/profile`](examples/twitter-profile) | X (Twitter) Profile API | 10 | `username=NASA` |
| [`/twitter/transcript`](examples/twitter-transcript) | X Video Transcript API | 10 | `url=https://x.com/NASA/status/2119833829389041896` |
| [`/twitter/tweet`](examples/twitter-tweet) | X (Twitter) Post API | 10 | `url=https://x.com/SpaceX/status/2131794819584491979` |
| [`/twitter/tweets`](examples/twitter-tweets) | X (Twitter) Posts API | 10 | `username=NASA` |
| [`/vinted/search`](examples/vinted-search) | Vinted Search API | 10 | none |
| [`/vinted/seller`](examples/vinted-seller) | Vinted Seller API | 10 | `seller=169150633` |
| [`/vinted/seller/items`](examples/vinted-seller-items) | Vinted Seller Items API | 10 | `seller=169150633` |
| [`/walmart/autocomplete`](examples/walmart-autocomplete) | Walmart Autocomplete API | 10 | `query=coffee` |
| [`/walmart/product`](examples/walmart-product) | Walmart Product API | 10 | `url=https://www.walmart.com/ip/15840257186` |
| [`/walmart/reviews`](examples/walmart-reviews) | Walmart Reviews API | 10 | `url=https://www.walmart.com/reviews/product/15840257186` |
| [`/walmart/search`](examples/walmart-search) | Walmart Product Search API | 10 | `query=coffee maker` |
| [`/wayback/captures`](examples/wayback-captures) | Wayback Machine Captures API | 10 | `url=example.com` |
| [`/wayback/snapshot`](examples/wayback-snapshot) | Wayback Machine Snapshot API | 10 | `url=nasa.gov` |
| [`/weibo/comments`](examples/weibo-comments) | Weibo Comments API | 10 | `id=5375068964397170` |
| [`/weibo/post`](examples/weibo-post) | Weibo Post API | 10 | `id=5375068964397170` |
| [`/weibo/profile`](examples/weibo-profile) | Weibo Profile API | 10 | `uid=2803301701` |
| [`/weibo/trending`](examples/weibo-trending) | Weibo Trending API | 10 | none |
| [`/wikipedia/article`](examples/wikipedia-article) | Wikipedia Article API | 10 | `title=Coffee` |
| [`/wikipedia/search`](examples/wikipedia-search) | Wikipedia Search API | 10 | `query=coffee` |
| [`/yahoo-finance/chart`](examples/yahoo-finance-chart) | Yahoo Finance Chart API | 10 | `symbol=AAPL` |
| [`/yahoo-finance/quote`](examples/yahoo-finance-quote) | Yahoo Finance Quote API | 10 | `symbols=AAPL,MSFT` |
| [`/yahoo-finance/search`](examples/yahoo-finance-search) | Yahoo Finance Search API | 10 | `query=apple` |
| [`/yelp/business`](examples/yelp-business) | Yelp Business API | 10 | `url=https://www.yelp.com/biz/joes-pizza-new-york-148` |
| [`/yelp/reviews`](examples/yelp-reviews) | Yelp Reviews API | 10 | `url=https://www.yelp.com/biz/joes-pizza-new-york-148` |
| [`/yelp/search`](examples/yelp-search) | Yelp Search API | 10 | `query=pizza`, `location=New York, NY` |
| [`/youtube/channel`](examples/youtube-channel) | YouTube Channel API | 10 | `channel_id=@MrBeast` |
| [`/youtube/channel/banner`](examples/youtube-channel-banner) | YouTube Channel Banner API | 10 | `channel_id=@mkbhd` |
| [`/youtube/channel/playlists`](examples/youtube-channel-playlists) | YouTube Channel Playlists API | 10 | `channel_id=@mkbhd` |
| [`/youtube/channel/posts`](examples/youtube-channel-posts) | YouTube Channel Posts API | 10 | `channel_id=@MrBeast` |
| [`/youtube/channel/search`](examples/youtube-channel-search) | YouTube Channel Search API | 10 | `channel_id=@MrBeast` |
| [`/youtube/channel/videos`](examples/youtube-channel-videos) | YouTube Channel Videos API | 10 | `channel_id=@MrBeast` |
| [`/youtube/comments`](examples/youtube-comments) | YouTube Comments API | 10 | `url=https://www.youtube.com/watch?v=dQw4w9WgXcQ` |
| [`/youtube/comments/replies`](examples/youtube-comments-replies) | YouTube Comment Replies API | 10 | `token=Eg0SCzBlM0dQZWExVHlnGAYygwEaUBIaVWd6SDh2bGlRU0pLSFFNR1pqeDRBYUFCQWciAggAKhhVQ1g2T1EzRGtjc2JZTkU2SDh1UVF1VkEyCzBlM0dQZWExVHlnQABICoIBAggBQi9jb21tZW50LXJlcGxpZXMtaXRlbS1VZ3pIOHZsaVFTSktIUU1HWmp4NEFhQUJBZw%3D%3D` |
| [`/youtube/frames`](examples/youtube-frames) | YouTube Video Frames API | 10 | `url=https://www.youtube.com/watch?v=dQw4w9WgXcQ` |
| [`/youtube/hashtag`](examples/youtube-hashtag) | YouTube Hashtag API | 10 | `tag=cooking` |
| [`/youtube/playlist`](examples/youtube-playlist) | YouTube Playlist API | 10 | `playlist_id=PLFgquLnL59alCl_2TQvOiD5Vgm1hCaGSI` |
| [`/youtube/post`](examples/youtube-post) | YouTube Community Post API | 10 | `url=https://www.youtube.com/post/UgkxJp81dF9CtGKfI1syjQ0osOPpLPfJWaoC` |
| [`/youtube/resolve`](examples/youtube-resolve) | YouTube Channel ID API | 10 | `handle=@mkbhd` |
| [`/youtube/search`](examples/youtube-search) | YouTube Search API | 10 | `query=nodejs tutorial` |
| [`/youtube/search/suggestions`](examples/youtube-search-suggestions) | YouTube Search Suggestions API | 10 | `query=python` |
| [`/youtube/shorts/trending`](examples/youtube-shorts-trending) | YouTube Trending Shorts API | 10 | none |
| [`/youtube/transcript`](examples/youtube-transcript) | YouTube Transcript API | 10 | `url=https://www.youtube.com/watch?v=dQw4w9WgXcQ` |
| [`/youtube/transcript/languages`](examples/youtube-transcript-languages) | YouTube Transcript Languages API | 10 | `url=https://www.youtube.com/watch?v=dQw4w9WgXcQ` |
| [`/youtube/video`](examples/youtube-video) | YouTube Tags API | 10 | `url=https://www.youtube.com/watch?v=dQw4w9WgXcQ` |
| [`/youtube/video/dislikes`](examples/youtube-video-dislikes) | YouTube Dislikes API | 10 | `url=https://www.youtube.com/watch?v=dQw4w9WgXcQ` |
| [`/youtube/video/sponsors`](examples/youtube-video-sponsors) | YouTube Video Sponsors API | 10 | `url=https://www.youtube.com/watch?v=dQw4w9WgXcQ` |
<!-- endpoints:end -->

## Good to know

- **Check `success`.** Every example does. A failed request returns `success: false`, a `code` such as `RATE_LIMITED` or `INVALID_API_KEY`, and a `message`.
- **Rate limits depend on your plan.** The free plan allows 10 requests a minute.
- **Keep the key out of code.** The examples read it from `SCRAPINGRABBIT_API_KEY`. Do not commit it.
- **A source can be down for a while.** You then get `UPSTREAM_ERROR` (Google Trends is the one most likely to do this). The call is not charged and the example is still correct, so try again later.
- **Sample inputs are public examples** such as `nasa` or `example.com`. Replace them with your own.

## Keep it current

```bash
node scripts/generate.mjs
```

This downloads the OpenAPI file and rewrites `examples/` and the table above. Do not edit the example files by hand, because the next run replaces them.

## License

MIT
