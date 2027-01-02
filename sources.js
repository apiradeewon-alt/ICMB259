// References under the figures, picture credits, and the list on references.html
const KA="Kotler &amp; Armstrong (2012)";
const FSRC={
 w1:{pestle:"Based on Aguilar (1967).",ikeatows:"TOWS matrix: Weihrich (1982).",tows:"TOWS matrix: Weihrich (1982).",carcost:'Idea from US EPA, <a href="https://www.epa.gov/greenvehicles/true-cost-car-ownership" target="_blank" rel="noopener">True cost of car ownership</a>.',value:"Adapted from "+KA+" and Zeithaml (1988)."},
 w2:{ladder:"Based on Reynolds &amp; Gutman (1988).",process:"Adapted from "+KA+"."},
 w3:{blackbox:"Adapted from "+KA+".",hof:"Based on Hofstede, Hofstede &amp; Minkov (2010).",refs:"Based on Childers &amp; Rao (1992).",susc:"Based on Bearden &amp; Etzel (1982).",personal:"Adapted from "+KA+".",selves:"Based on Sirgy (1982)."},
 w4:{maslow:"Based on Maslow (1943).",info:"Memory stages: Atkinson &amp; Shiffrin (1968).",memory:"Based on Atkinson &amp; Shiffrin (1968).",process:"Adapted from "+KA+".",risks:"Based on Jacoby &amp; Kaplan (1972).",belk:"Based on Belk (1975).",post:"Dissonance: Festinger (1957)."},
 w5:{stp:"Adapted from "+KA+". Segmentation idea: Smith (1956).",bases:"Adapted from "+KA+".",behav:"Adapted from "+KA+".",req:"Adapted from "+KA+".",targets:"Adapted from "+KA+".",value:"Based on Sheth, Newman &amp; Gross (1991).",diffs:"Adapted from "+KA+".",criteria:"Adapted from "+KA+".",stmt:"Format adapted from "+KA+"."},
 w6:{levels:"Adapted from "+KA+".",classes:"Adapted from "+KA+". First idea: Copeland (1923).",cues:"Based on Szybillo &amp; Jacoby (1974).",npd:"Adapted from "+KA+".",bstrat:"Adapted from "+KA+".",plc:"Adapted from "+KA+". See also Levitt (1965).",adopt:"Source: Rogers (2003).",bcg:"Based on Henderson (1970), Boston Consulting Group."},
 w7:{value:"Based on Zeithaml (1988).",ref:"Based on Mazumdar, Raj &amp; Sinha (2005).",methods:"Adapted from "+KA+".",newp:"Adapted from "+KA+".",mix:"Adapted from "+KA+".",adj:"Adapted from "+KA+".",eve:"Based on Nagle &amp; Müller (2018).",cut:"Based on Nagle &amp; Müller (2018).",vw:"Based on Van Westendorp (1976)."},
 w8:{functions:"Adapted from Kerin &amp; Hartley, <i>Marketing</i>.",contact:"Adapted from "+KA+".",length:"Adapted from "+KA+".",intensity:"Adapted from "+KA+".",conflict:"Adapted from "+KA+".",design:"Adapted from "+KA+".",evaluate:"Adapted from "+KA+"."},
 w9:{process:"Adapted from "+KA+".",aida:"Based on Strong (1925).",mix:"Adapted from "+KA+".",bway:"Adapted from "+KA+".",pushpull:"Adapted from "+KA+"."}
};
function addSrc(FIG,w){for(const[k,v]of Object.entries(FSRC["w"+w]||{}))if(FIG[k])FIG[k]+=`<p class="fsrc">${v}</p>`}
const PIC={
 "w6-pk-promote.jpg":["Gawatt / Backbone Branding","https://packageinspiration.com/gawatt-emotions/"],
 "w6-pk-reuse.jpg":["Samsung","https://news.samsung.com/global/samsung-to-introduce-eco-packaging-for-its-lifestyle-tv-lineup"],
 "w6-r-banana.jpg":["E-mart","https://time.com/5361209/banana-hack"],
 "w6-r-wickes.jpg":["Wickes / Iris","https://www.thedrum.com/news/2017/08/24/wickes-raises-awareness-skin-cancer-offering-tradespeople-sun-cream-paint-pot"],
 "w8-makro-deskshop.jpg":["Makro Colombia / VML","https://www.vml.com/work/deskshops"],
 "w8-heineken-1.jpg":["Heineken / Greyhound Café","https://thestandard.co/?p=56516"],
 "w8-heineken-2.jpg":["Heineken / Greyhound Café","https://thestandard.co/?p=56516"],
 "w8-heineken-3.jpg":["Heineken / Greyhound Café","https://thestandard.co/?p=56516"],
 "w8-pimkie-photo.jpg":["Pimkie / Happiness Brussels","https://www.adsoftheworld.com/campaigns/mini-fashion-bar"],
 "w8-t-cereal-cafe.jpg":["Cereal Killer Cafe, London","https://businessinsider.in/Inside-the-London-cereal-cafe-that-was-attacked-by-an-angry-mob/The-cafe-stocks-20-different-toppings-and-a-crazy-30-varieties-of-milk-/slideshow/49184533.cms",1],
 "w9-t-aware.jpg":["@TheEllenShow on X, 2014","https://en.wikipedia.org/wiki/Oscar_selfie"],
 "w9-t-appeal.jpg":["McDonald's UK / Leo Burnett","https://leoburnett.co.uk/raise-your-arches/"],
 "w9-t-ruavieja1.jpg":["Ruavieja / Leo Burnett Madrid","https://www.adsoftheworld.com/campaigns/we-have-to-see-more-of-each-other"],
 "w9-t-hillhouse.jpg":["Ad Addict; campaign by Netflix","https://www.timeout.com/bangkok/news/have-you-seen-ghosts-at-bts-stations-around-bangkok-101918"],
 "w9-t-kfc.jpg":["KFC Thailand / VML","https://vml.com/work/kfc-cny-incense"],
 "w9-t-dyson.jpg":["Dyson, reported by Amarin TV","https://www.amarintv.com/spotlight/business-marketing/44739"],
 "w9-bv-trophy.jpg":["belVita / Droga5","https://www.mediapost.com/publications/article/219566/belvita-uses-3d-printing-for-campaign-trophies.html"],
 "w9-bv-social.jpg":["belVita / Droga5","https://www.mediapost.com/publications/article/219566/belvita-uses-3d-printing-for-campaign-trophies.html"],
 "w9-bv-tv.jpg":["belVita / Droga5","https://www.mediapost.com/publications/article/219566/belvita-uses-3d-printing-for-campaign-trophies.html"],
 "w9-bv-swag.jpg":["belVita / Droga5","https://lbbonline.com/news/get-some-belvita-swag-with-virtual-morningwin-shop"]
};
const BRAND={"w5-p-paper.jpg": "Double A", "w4-p-dyson.jpg": "Dyson Zone", "w4-p-garden.jpg": "aspara", "w4-p-robot.jpg": "Ninebot", "w4-p-shoe.jpg": "Panasonic", "w5-p-bear.jpg": "Build-A-Bear Workshop", "w5-p-domino-reg.jpg": "Domino’s", "w5-p-downy.jpg": "Downy", "w5-p-ff.jpg": "Fitness First", "w5-p-lefty.jpg": "Lefty’s", "w5-p-moon.jpg": "Wildalp", "w5-p-right.jpg": "The Right Stuff", "w5-p-thredup.jpg": "thredUP", "w6-f-avert.jpg": "Kleenex Avert", "w6-f-carton.jpg": "Kellogg’s Special K", "w6-f-cereal.jpg": "Kellogg’s Breakfast Mates", "w6-f-yogurt.jpg": "Clairol", "w7-p-glasses.jpg": "Ray-Ban Stories", "w7-t-grab.jpg": "Uber", "w8-d-chat.jpg": "Jumbo", "w8-t-golf.jpg": "PGA TOUR Superstore", "w9-t-sample.jpg": "Jumbo", "w9-t-inspire.jpg": "Nike", "w9-t-placement.jpg": "CP", "w3-p-camera.jpg": "Panasonic Lumix", "w5-p-car-beh.jpg": "Mitsubishi", "w5-p-car-demo.jpg": "Toyota Alphard", };
const SHORT={"w6-pk-promote.jpg": "Backbone Branding", "w6-pk-reuse.jpg": "Samsung Newsroom, 2020", "w6-r-banana.jpg": "TIME", "w6-r-wickes.jpg": "Iris", "w8-makro-deskshop.jpg": "VML", "w8-pimkie-photo.jpg": "Happiness Brussels", "w9-t-aware.jpg": "@TheEllenShow, 2014", "w9-t-appeal.jpg": "Leo Burnett", "w9-t-ruavieja1.jpg": "Leo Burnett Madrid", "w9-t-hillhouse.jpg": "Ad Addict", "w9-t-kfc.jpg": "VML", "w9-t-dyson.jpg": "Amarin TV", "w9-bv-tv.jpg": "Droga5"};
function creditPics(){document.querySelectorAll('figure img[src^="img/"]').forEach(i=>{const n=BRAND[i.getAttribute("src").slice(4)],k=i.closest("figure").querySelector("figcaption");if(n&&k&&!k.querySelector(".csrc"))k.insertAdjacentHTML("beforeend",` <span class="csrc">Brand: ${n}</span>`)});document.querySelectorAll('figure img[src^="img/"]').forEach(i=>{const f=i.getAttribute("src").slice(4),n=SHORT[f],k=i.closest("figure").querySelector("figcaption");if(n&&k&&!k.querySelector(".cin"))k.insertAdjacentHTML("beforeend",` / <a class="cin" href="${PIC[f][1]}" target="_blank" rel="noopener">${n}</a>`)})}
document.addEventListener("DOMContentLoaded",()=>setTimeout(creditPics,0));
// tabs inside one key idea (works on the page and in Present)
document.addEventListener("click",e=>{const b=e.target.closest(".tset-b button");if(!b)return;const s=b.closest(".tset");s.querySelectorAll(".tset-b button").forEach(x=>x.setAttribute("aria-pressed",x===b));s.querySelectorAll(".tset-p>section").forEach(x=>x.classList.toggle("on",x.dataset.p===b.dataset.t))});
