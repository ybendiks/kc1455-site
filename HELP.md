# How to update kc1455.org (for Mike)

You never touch code. You tell **Jules** what you want in plain English, check a preview, and click **Merge**. Nothing changes on the real website until you click Merge, and anything can be undone.

## Every time, 6 steps

1. Open **jules.google.com**, signed in with your Gmail. Pick the **kc1455-site** project.
2. Type what you want, with full details (date, time, place, price).
   Have a flyer? First ask the Gemini app: "Write out the event details from this flyer," then paste its answer into Jules.
3. Jules shows a **plan**. Read it. If it's right, approve it. If not, tell it what's wrong.
4. When Jules is done, have it publish a pull request, then open the GitHub link it gives you.
5. On that GitHub page, wait about a minute for the **Cloudflare** comment and click its **Preview** link. Check spelling, dates and times.
6. Looks right? Click the green **Merge pull request** button, then **Confirm merge**. The real site updates in about a minute.
   Not right? Tell Jules what to fix and check the preview again.

## Things you can say to Jules

| You want to | Type something like |
| --- | --- |
| Add an event | "Add the Lenten Fish Fry, every Friday March 5 to April 2, 4:30 to 7 PM, St. James School cafeteria, $12 adults." |
| Change officers | "New officers for 2027: Grand Knight is ..., Deputy Grand Knight is ..." |
| Change the meeting time | "Our meetings are now the second Tuesday of each month at 7 PM at the hall." |
| Add photos | Upload them to the gallery-inbox folder on GitHub first, then: "Make a photo album called Fish Fry 2027 from the photos in gallery-inbox." |
| Turn on online donations | "Turn on online donations using this Zeffy link: ..." |
| Fix a mistake | "The fish fry price on the Events page should be $13, not $12." |
| Take something down | "Hide the Christmas party event." |
| Undo | "Undo my last merged change." |
| Add a news post | "Write a short news post about the banquet. We raised $14,200." |

## Good habits

- Always open the preview before merging.
- One change per request is easiest to check. The free Jules plan allows 15 requests a day.
- Don't post members' home addresses or personal phone numbers.

## If something goes wrong

- On the preview: just tell Jules what's wrong. The real site hasn't changed.
- On the real site: tell Jules "Undo my last merged change," then merge that.
- Jules says it can't do something, or talks about "settings," "DNS," "hosting" or "workflows": stop and call Yuris.
