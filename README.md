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

A call costs the credits listed below, and only when it returns data. A failed call is free.

## Endpoints

<!-- endpoints:start -->
| Endpoint | What it does | Credits | Sample input |
| --- | --- | --- | --- |
| [`/account/credits`](examples/account-credits) | Credit balance | free | none |
| [`/amazon/autocomplete`](examples/amazon-autocomplete) | Amazon Autocomplete API | 10 | `query=wireless mouse` |
| [`/amazon/bestsellers`](examples/amazon-bestsellers) | Amazon Best Sellers API | 10 | `category_id=electronics` |
| [`/amazon/offers`](examples/amazon-offers) | Amazon Offers API | 10 | `asin=0735211299` |
| [`/amazon/search`](examples/amazon-search) | Amazon Product Search API | 20 | `query=wireless mouse` |
| [`/apple/product`](examples/apple-product) | App Store App API | 10 | `product_id=534220544` |
| [`/apple/reviews`](examples/apple-reviews) | App Store Reviews API | 10 | `product_id=1232780281` |
| [`/apple/search`](examples/apple-search) | App Store Search API | 10 | `query=notion` |
| [`/email/verify`](examples/email-verify) | Email Verification API | 10 | `email=hello@example.com` |
| [`/google/ads-transparency/ads`](examples/google-ads-transparency-ads) | Google Ads Transparency Ads API | 10 | `domain=nike.com` |
| [`/google/ads-transparency/advertisers`](examples/google-ads-transparency-advertisers) | Google Ads Transparency Advertisers API | 10 | `query=nike` |
| [`/google/autocomplete`](examples/google-autocomplete) | Google Autocomplete API | 10 | `query=youtube transcript` |
| [`/google/finance`](examples/google-finance) | Google Finance API | 20 | `ticker=AAPL:NASDAQ` |
| [`/google/flights`](examples/google-flights) | Google Flights API | 20 | `departure_id=JFK`, `arrival_id=LAX`, `outbound_date=2027-06-15` |
| [`/google/hotels`](examples/google-hotels) | Google Hotels API | 20 | `query=Paris`, `check_in_date=2027-06-15`, `check_out_date=2027-06-22` |
| [`/google/maps`](examples/google-maps) | Google Maps Search API | 10 | `query=coffee in austin tx` |
| [`/google/maps/photos`](examples/google-maps-photos) | Google Maps Photos API | 10 | `data_id=0x89c259a61c75684f:0x79d31adb123348d2` |
| [`/google/maps/place`](examples/google-maps-place) | Google Maps Place API | 10 | `query=Blue Bottle Coffee Hayes Valley San Francisco` |
| [`/google/maps/reviews`](examples/google-maps-reviews) | Google Maps Reviews API | 10 | `data_id=0x89c259a61c75684f:0x79d31adb123348d2` |
| [`/google/news`](examples/google-news) | Google News API | 10 | `query=openai` |
| [`/google/patents`](examples/google-patents) | Google Patents Search API | 10 | `query=drone delivery` |
| [`/google/patents/details`](examples/google-patents-details) | Google Patent Details API | 10 | `patent_id=US10000000B2` |
| [`/google/play/app`](examples/google-play-app) | Google Play App API | 20 | `app_id=com.whatsapp` |
| [`/google/play/reviews`](examples/google-play-reviews) | Google Play Reviews API | 10 | `app_id=com.whatsapp` |
| [`/google/play/search`](examples/google-play-search) | Google Play Search API | 20 | `query=notes` |
| [`/google/scholar/author`](examples/google-scholar-author) | Google Scholar Author API | 10 | `author_id=JicYPdAAAAAJ` |
| [`/google/trends`](examples/google-trends) | Google Trends API | 10 | `query=chatgpt` |
| [`/google/trends/autocomplete`](examples/google-trends-autocomplete) | Google Trends Autocomplete API | 10 | `query=openai` |
| [`/instagram/highlights`](examples/instagram-highlights) | Instagram Highlights API | 50 | `username=nasa` |
| [`/instagram/profile`](examples/instagram-profile) | Instagram Profile API | 50 | `username=nasa` |
| [`/instagram/username/check`](examples/instagram-username-check) | Instagram Username Availability API | 50 | `username=nasa` |
| [`/seo/domain-age`](examples/seo-domain-age) | Domain Age API | 10 | `domain=example.com` |
| [`/seo/domain-authority`](examples/seo-domain-authority) | Domain Authority API | 10 | `domain=example.com` |
| [`/seo/website-traffic`](examples/seo-website-traffic) | Website Traffic API | 10 | `domain=github.com` |
| [`/snapchat/profile`](examples/snapchat-profile) | Snapchat Profile API | 50 | `username=kyliejenner` |
| [`/tiktok/engagement`](examples/tiktok-engagement) | TikTok Engagement Rate API | 50 | `username=zachking` |
| [`/tiktok/profile`](examples/tiktok-profile) | TikTok Profile API | 50 | `username=zachking` |
| [`/tiktok/transcript`](examples/tiktok-transcript) | TikTok Transcript API | 50 | `url=https://www.tiktok.com/@mrbeast/video/7697653789007908126` |
| [`/tiktok/username/check`](examples/tiktok-username-check) | TikTok Username Availability API | 50 | `username=zachking` |
| [`/twitter/transcript`](examples/twitter-transcript) | X Video Transcript API | 50 | `url=https://x.com/NASA/status/2119833829389041896` |
| [`/walmart/autocomplete`](examples/walmart-autocomplete) | Walmart Autocomplete API | 10 | `query=coffee` |
| [`/walmart/product`](examples/walmart-product) | Walmart Product API | 10 | `url=https://www.walmart.com/ip/15840257186` |
| [`/walmart/reviews`](examples/walmart-reviews) | Walmart Reviews API | 10 | `url=https://www.walmart.com/reviews/product/15840257186` |
| [`/walmart/search`](examples/walmart-search) | Walmart Product Search API | 10 | `query=coffee maker` |
| [`/youtube/channel`](examples/youtube-channel) | YouTube Channel API | 10 | `channel_id=@MrBeast` |
| [`/youtube/channel/banner`](examples/youtube-channel-banner) | YouTube Channel Banner API | 10 | `channel_id=@mkbhd` |
| [`/youtube/channel/playlists`](examples/youtube-channel-playlists) | YouTube Channel Playlists API | 10 | `channel_id=@mkbhd` |
| [`/youtube/channel/posts`](examples/youtube-channel-posts) | YouTube Channel Posts API | 10 | `channel_id=@MrBeast` |
| [`/youtube/channel/search`](examples/youtube-channel-search) | YouTube Channel Search API | 10 | `channel_id=@MrBeast` |
| [`/youtube/channel/videos`](examples/youtube-channel-videos) | YouTube Channel Videos API | 10 | `channel_id=@MrBeast` |
| [`/youtube/comments`](examples/youtube-comments) | YouTube Comments API | 10 | `url=https://www.youtube.com/watch?v=dQw4w9WgXcQ` |
| [`/youtube/comments/replies`](examples/youtube-comments-replies) | YouTube Comment Replies API | 10 | `token=Eg0SC2RRdzR3OVdnWGNRGAYygwEaUBIaVWd5YUVFNFJLM0xtRTA2RmVKcDRBYUFCQWciAggAKhhVQ3VBWEZrZ3N3MUw3eGFDZm5kNUpKT3cyC2RRdzR3OVdnWGNRQAFICoIBAggBQi9jb21tZW50LXJlcGxpZXMtaXRlbS1VZ3lhRUU0UkszTG1FMDZGZUpwNEFhQUJBZw%3D%3D` |
| [`/youtube/frames`](examples/youtube-frames) | YouTube Video Frames API | 10 | `url=https://www.youtube.com/watch?v=dQw4w9WgXcQ` |
| [`/youtube/hashtag`](examples/youtube-hashtag) | YouTube Hashtag API | 10 | `tag=cooking` |
| [`/youtube/post`](examples/youtube-post) | YouTube Community Post API | 10 | `url=https://www.youtube.com/post/UgkxJp81dF9CtGKfI1syjQ0osOPpLPfJWaoC` |
| [`/youtube/resolve`](examples/youtube-resolve) | YouTube Channel ID API | 10 | `handle=@mkbhd` |
| [`/youtube/search`](examples/youtube-search) | YouTube Search API | 10 | `query=nodejs tutorial` |
| [`/youtube/search/suggestions`](examples/youtube-search-suggestions) | YouTube Search Suggestions API | 10 | `query=minecraft` |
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
- **Google Trends can fail.** Last checked 2026-12-03, `google-trends` returned `UPSTREAM_ERROR` because Google was not answering. A call like that is not charged, and the example is correct.
- **Sample inputs are public examples** such as `nasa` or `example.com`. Replace them with your own.

## Keep it current

```bash
node scripts/generate.mjs
```

This downloads the OpenAPI file and rewrites `examples/` and the table above. Do not edit the example files by hand, because the next run replaces them.

## License

MIT
