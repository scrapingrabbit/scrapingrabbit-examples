# n8n workflows

Import a file in n8n: open a new workflow, then the menu with the three dots, **Import from File**. They use only nodes that come with n8n, so there is nothing to install.

## new-channel-transcripts.json

Follow a YouTube channel and get the transcript of each new video once.

1. Every day it lists the channel's newest videos (10 credits).
2. A data table in n8n remembers the videos you have. They stop before the paid call.
3. Each new video's transcript (10 credits) is saved to the table and passed on to your next step.

A video without captions costs nothing and is tried again on the next run. A first run with five videos costs up to 60 credits.

**Set up**

1. Get a free key at https://scrapingrabbit.com/dashboard/keys.
2. In **List the newest videos**, create a **Header Auth** credential: Name `x-api-key`, Value your key. Choose the same one in **Get the transcript**.
3. Put your channel in **Settings**.
4. Click **Execute workflow** once, then publish the workflow for the daily run.

Tested with n8n 3.7.5 and 2.50.18.

## local-businesses-to-table.json

Get the businesses of one trade in your towns from Google Maps, each saved once, and see the ones that are new to your list every week.

1. Every Monday it runs your searches, such as "dentist in Leeds" (10 credits for each page of about 20 businesses).
2. Each business is saved once, by Google's place ID: name, phone, website, rating, number of reviews, address and a link to Google Maps.
3. Only the new ones go on to your next step.

Two searches with two pages cost up to 40 credits a week. If a search fails, the others are still saved, and the run ends with an error that names the search. A failed call costs nothing.

**Set up**

1. Get a free key at https://scrapingrabbit.com/dashboard/keys.
2. In **Search Google Maps**, create a **Header Auth** credential: Name `x-api-key`, Value your key.
3. Put your searches in **Settings**, always a trade and a place.
4. Click **Execute workflow** once, then publish the workflow for the weekly run.

A phone number or website is only there when the business published it. Google does not always show the same businesses, so "new" means new to your table.

Tested with n8n 3.7.5 and 2.50.18.
