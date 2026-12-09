Anastasia Eric and Katharina Wette

Ubiquotous Assignment 3

Task 1

Question 1 : 

I went on the website of Zalando, a shopping page. What worked is that the eye followed all my actions. When I searched for "Sport Schuhe" in the search bar of Zalando it followed it and every product I was interested, the eye looked at aswell. 
Also the miners came and mined away what I tipped into the search bar.
I also looked at what happened on Youtube and the eye kept following me as predicted there as well. For these 30 minutes this eye was extremely disturbing. I would not want to type anything personal anywhere with it looking. Also the data miners made me realize that they really remember my data. Not only that the eye is looking at my every move, but these miners really take my email address and run away with it. 

Question 2 : 

I think what works well is the understanding. Every human that can see, knows how it feels to be looked at. I don't think this is age dependent. 
What I think is missing is the next step: What happens with this data that the miners take away. Where is it used and what are the direct consequences. That is also the answer to the question: if I know what to do with this information. I don't know what happens with this data so I dont' feel the urge yet to change my behaviour. 

Question 3 : 

The eye shows that I am being watched, but not what it does with the data. 
The eye shows that I am being tracked, but after one week I wouldn't notice it anymore. 

Task 2: Five ideas:

| # | Name | Description (one sentence) | Sketch |
|---|------|----------------------------|--------|
| 1 | Cave of the Data | A cave button opens an underground view where miners sort the data just taken from the page and show which companies received it and what they typically use it for | ![Sketch idea 1](sketches/idea-1.jpg) |
| 2 | Ghost Cursors | Your mouse pointer is followed by faint extra pointers, one per tracking company, that copy every move you make. | ![Sketch idea 2](sketches/idea-2.jpg) |
| 3 | Close the Door | Clicking a company in a list of doors shuts that door and tells you exactly how to block that tracker in your browser settings. | ![Sketch idea 3](sketches/idea-3.jpg) |
| 4 | Money Counter | A coin counter ticks up with the estimated advertising value of what you just gave away (figures from research, clearly marked as estimates) | ![Sketch idea 4](sketches/idea-4.jpg) |
| 5 | Honest Buttons | Buttons on the page are relabelled with what they really do, so "Sign in with Google" becomes "Sign in and send all your data to Google" and you get a window where you see where you are really sending your giving your data away. | ![Sketch idea 5](sketches/idea-5.jpg) |


We choose idea 1 and 5, because we think they are the most fun ones. We also think these ideas would really help with the next step, not only realizing that you're being tracked but also why and what happens when you don't change your behaviour.

**Idea 1 – Cave of the Data.** In Task 1 our biggest problem was that we did not know what happens to the data the miners carry away, so we felt no reason to change our behaviour. The cave answers that: it shows which fields we filled in and which companies were watching the page, and what that kind of company typically does with data. The companies come from the trackers the extension really detects, the "typical use" is a general description per kind of tracker, and it only opens when you click it, so it does not get in the way.

**Idea 5 – Honest Buttons.** Our second problem was that after a week we would stop noticing the eye. Honest Buttons appear exactly at the moment of the decision, when you are about to click "Sign in" or "Continue", and they change the page itself, which is harder to ignore than something in the corner. They only appear on hover and only when trackers were really detected, they name those companies, and the button still works normally. It is also small enough to build in the time we have.

Task 3 :

We built idea 1 (Cave of the Data) and idea 5 (Honest Buttons) into our fork. Both have their own switch in the panel and their own folder (`src/content/cave/` and `src/content/honest-buttons/`). How to turn them on and which files changed is in the README.

**What is real and what is not (honesty).**
- Real: the companies, their domains and the number of requests come from the trackers the extension detects on the page. The fields in the cave are the fields we filled in (label, kind and number of characters).
- Not observed: the extension cannot see which company receives which field. The cave shows the companies that were watching the page while we filled in the fields, and the buttons say "while Google watches". We do not claim that each field was sent to each company.
- General, not measured: the short phrases on the cave's buyer chips (e.g. "ads that follow you") are general descriptions per kind of tracker that we wrote ourselves. To keep the cave simple it does not show this note on screen, so we state it here.
- Drawn, not real: the miner, gems, buyers and banknotes in the cave scene are pictures; only the number of gems and the buyers' names come from real data.
- Scripted: the miners coming out of the cave and going back in is an animation. They come when we type on a page with trackers, but they do not carry real data; the cave only becomes clickable once the animation has finished.
- Jokes: the shipping label of the Honest Buttons ("DPS – Data Parcel Service", the barcode and stamps like "HANDLE WITH GREED") is humour we made up. Only "To" (the trackers detected on the page) and "Inside" (which kinds of fields hold something) are real.
- On Nimbus Market, the trackers are mocked by the site itself (`mock-tracking.js`). The extension detects them like real trackers.

**Privacy.** Neither feature reads, stores or sends what we type. They only use the field labels, kinds and character counts that the extension already collects, and the button's own text.

