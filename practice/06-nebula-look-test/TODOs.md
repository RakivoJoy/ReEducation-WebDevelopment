Nebula Drifter Look Test TODOs
Creat a new backlog and wait for approval. Answer any questions I have. Quiz about uncertainties.
I can do a manual check at the end. Take screenshot after all the changes or at important visual changes.
Read from handover.md for previous context.


# General
? Am I teleporting when using the 1-5 shortcuts?
- Let objects only load in outside the front view or pop in smoothly (sacle and transperancy) and never suddenly. Smooth can be a dot/miniature from long distance to be reaveald as an actual object. Dots not to be confused with stars.
- When at SL20+, objects can spawn quickly and blip by. Like it is now. These objects dont have to spawn outside of POV. Maybe have it as a percentage between SL10 and SL20.
- Some object turn into other objects at times. I guess this due blending between space. Avoid this if possible. Makes for an odd future gaming experience.
- Implement an Autopilot Mode that Autofly and AutoRandomse Region/Visuals mode (Light,Medium, Heavy . This to be able to give trippy screen saver effect. FPS can be locked to 30 or 60 in this mode.
- Sprint Boost should enable you to temporary reach SL 300 for few secs only for automaticlly go down to 100 SL.
- Cruiste Boost lets you reach SL20.
- Objects should be spread out more as a default. OBjects can sometimes appear in clusters, lines or other patterns. Random pattens instead of set patterns would be great.
- Ignore bloom for any setting related stuff. Maybe even remove it if it is causing performance issues or legacy code. Advise me here. I am favoring removal since it is making things more complicated.
- Slot 1 and 2 should be prefilled with something when there is a new game. We didnt override slot 1 and 2 for elgacy reaon but a new user should have something there.
- I should be able to travel to all presets via the Look Lab too.
- All presets should be viewable/editable. Remake their menu so it suit more area presets.

# Visuals
- Inside Nebula only briefly looked cloudy when I was in a cloud...that look should be permeating.


# Tech
- Organise the scripts.
- Advise me about an archtecture that would work for both future look tests and game. 
- Considering online/account connectivity for high scores. Github login makes sense to start with.


# UI/UX
- Move the object and distance label to be more down from center. Somewhere between center and the entity head.
- Add Y as a shortcut for randomsing the settings
- Show me the coord (X,Y,Z) in the corner below the region name.


# Gameplay Ideas (to be confirmed)

## Game Modes
- Zen Discovery mode. Always there as a look test. Only here you can be stationary.
- Autopilot Mode i.e screen saver mode. 30 fps.

- Timed Run with scores. Default game mode. 10min should be good.
- Endless Run with cumulating score and highest score in an time intervall (2mins?). Experimental game mode TBD to implement. Should be easy to do once Timed Runs are in.

- Disable 1-5 shortcut when in game mode. And similar cheats.

## Space Collectable Objects and scores
- Color the same objects differently. Have 3 common colors, 2 uncommon and 1 rare color for each object - C/U/R. Different objects can have different color sets.
- R objects can gave straight beams so they can be found easier.
- U objects can have larger glow effect.
- The entity dont have physical body and dont actually collide with anything. We absorb or scan objects when we are nearby them. Collision is only refering tho coords in the physics simulationn.
- Colliding with an item makes it explode with suitable vfx. It should be celebatory and more with higher rarity.
- Collecting same type of items builds a combo chain, with rarer colors giving higher multiplier (addative for C/U and multplicative for the R color).
- Collectable objects dissapear after a time depending on rarity. rare items stays for longer (30-60 secs).
- Orbs, Rings, Crystals are collectable too.



## Space Permananet Objects
- Permanent objects dont explode but give you popints or other bonuses.
- Planet should be rare and give lot of points when you pass them. We dont explode planets.
- Jelly gives you fuel. You need fuel to boost. You have a fuel tank. We dont explode creatures but could absorb them without deleting them. TBD about absorbtion.
- Suggest other permanent objects.
- Space whale would be cool.
- Space serpents.

## New objects
- Permanent: Worm Holes for teleportions. Further distance the current Orb of Teleportation.


# Audio
 
- **Music:** gentle and melodic. Generative? Advise me here.
- **Reactive sound:** each pickup plays a note in the music's key, so the flight path composes a melody.

## Game design questions
- Upgrades? Rougelite or rougelike? Comme with suggestions of upgrades.
- How should objects spawn? When? Where? Rarity between objects? Help out here.
- Is scoring the most interesting gameplay we can do? Suggest other ones to me. We had scanning and catalog creatures too.

- Each object have their home region where there is only one type of object family.
- There are regions where different distrubtion of object families. Suggest me interesting mixes of objects and interactions/scoring between objects.
- There are regions where the objects are very random. Distrubtion can be random up to 4 families or totally random.
- Achievements could be to explode/fly by/scan X amount of objects + rarities. Achievements could unlocke features/regions/objects like Vampire Survivor.
- Should objects travel towards the entity afte being in their vicinty? Ie be nearby to collect.


- Ask me other questions about game play, motivation , outcomes. Questions a senior game deisgner, producer and PM would ask (3 people). I dont need to monetise this project though.
- Lots of questions. Implement MVP stuff first so I can try and come back with an answer.

## Testing
- Keep areas with lot of objects for play testing purposes. Also different test region of related objects.