CHRISTMAS SURPRISE FOR YIM
=========================

Files:
- index.html : website structure and letter content
- style.css  : visual design and responsive layout
- script.js  : Three.js room, interactions, timeline and final countdown
- assets/memories/ : the 10 uploaded photos

HOW TO RUN
1. Extract the ZIP.
2. Open the extracted folder in Visual Studio Code.
3. Install the "Live Server" extension if you do not already have it.
4. Right-click index.html and choose "Open with Live Server".
   Do not open index.html by double-clicking because Three.js uses JavaScript modules.
5. An internet connection is required for Three.js, Google Fonts and the YouTube embed.

CUSTOMIZE
- Photos are stored in assets/memories/ and referenced in script.js.
- The timeline captions are in the `memories` array near the bottom of script.js.
- The letter text is in index.html inside #letter-section.
- The YouTube video ID is QKWnSnlzg1E in script.js.

NOTES
- YouTube playback may require a tap depending on browser autoplay settings.
- The 3D room is built from procedural Three.js geometry; it is not a pre-rendered image.
- Responsive layout supports phones, tablets and desktop screens.
