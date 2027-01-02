/* Update once a term: everything that changes from term to term is in this one file.
   start = Monday of week 1 · end = last day of the exam period · days = class days (1 Mon … 5 Fri), leave out if not known yet
   off = days with no class · soft = dates from this day on may still change · dates = extra key dates [date, text, link] · client = the group project brand
   When a term is over the page moves to the next one by itself; with no term left it shows no dates. */
window.ICMB_TERMS=[
 {name:"Trimester 2",start:"2027-01-04",end:"2027-04-04",last:"2027-03-27",days:[1,3],
  off:[], /* 22 Feb is a class day (confirmed 2 Jan 2027) */
  dates:[["2027-02-05","PENCOM brand briefing, online","#assess-project"],["2027-02-12","PENCOM factory tour, optional","#assess-project"],["2027-03-29","Final exam","#assess-exam"]],
  client:{name:"PENCOM",
   about:"A Thai pen maker in Sam Phran, Nakhon Pathom, since 1995. Its pen was used in polling stations across the country in the February 2026 election and went viral.",
   task:"Create a 6- to 12-month marketing plan, built around one key campaign, that makes PENCOM a brand Gen Z knows, likes and loves.",
   brief:"brief.html",note:"Hand in your research plan before the briefing. You can update your questions after you hear from the brand. Briefing link and factory tour sign-up: see Google Classroom. Places on the tour are limited."}},
 {name:"Trimester 3",start:"2027-04-19",end:"2027-07-18",last:"2027-07-10",
  off:[["2027-05-04","No class: Coronation Day"],["2027-05-20","No class: Visakha Bucha Day"],["2027-06-03","No class: Queen Suthida's Birthday"]],dates:[]}
];
/* Class by class, the same every term (24 classes): topic weeks 1–9 have two classes, week 10 has one review.
   V = before week 5: research plan due and help with the midterm video · S = groups share their research results, between the two week 9 classes,
   so they have a week to prepare the campaign · C = project consultation, before the review class · P = final presentations.
   If a holiday takes a class away, C moves to a make-up day, announced in class. */
window.ICMB_PLAN=[1,1,2,2,3,3,4,4,"V",5,5,6,6,7,7,8,8,9,"S",9,"C",10,"P","P"];
window.ICMB_SPECIAL={V:[["Research plan and customer questions due","#assess-project"],["Consultation for your midterm video","#assess-midterm"]],S:[["Share your interview or survey results","#assess-project"]]};
