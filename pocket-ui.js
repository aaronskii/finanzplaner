'use strict';
/* Finanzplaner UI. Lucide vector icons (ISC): see LICENSE-icons.txt. */
const plannerIconPaths={
 "trend":"<path d=\"M16 7h6v6\"/><path d=\"m22 7-8.5 8.5-5-5L2 17\"/>",
 "home":"<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\"/><path d=\"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"/>",
 "shield":"<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"/><path d=\"m9 12 2 2 4-4\"/>",
 "gift":"<path d=\"M12 7v14\"/><path d=\"M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8\"/><path d=\"M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5\"/><rect x=\"3\" y=\"7\" width=\"18\" height=\"4\" rx=\"1\"/>",
 "wallet":"<path d=\"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1\"/><path d=\"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4\"/>",
 "grid":"<rect width=\"7\" height=\"9\" x=\"3\" y=\"3\" rx=\"1\"/><rect width=\"7\" height=\"5\" x=\"14\" y=\"3\" rx=\"1\"/><rect width=\"7\" height=\"9\" x=\"14\" y=\"12\" rx=\"1\"/><rect width=\"7\" height=\"5\" x=\"3\" y=\"16\" rx=\"1\"/>",
 "sliders":"<path d=\"M10 5H3\"/><path d=\"M12 19H3\"/><path d=\"M14 3v4\"/><path d=\"M16 17v4\"/><path d=\"M21 12h-9\"/><path d=\"M21 19h-5\"/><path d=\"M21 5h-7\"/><path d=\"M8 10v4\"/><path d=\"M8 12H3\"/>",
 "download":"<path d=\"M12 15V3\"/><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/><path d=\"m7 10 5 5 5-5\"/>",
 "upload":"<path d=\"M12 3v12\"/><path d=\"m17 8-5-5-5 5\"/><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/>",
 "edit":"<path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\"/><path d=\"m15 5 4 4\"/>",
 "close":"<path d=\"M18 6 6 18\"/><path d=\"m6 6 12 12\"/>",
 "phone":"<rect width=\"14\" height=\"20\" x=\"5\" y=\"2\" rx=\"2\" ry=\"2\"/><path d=\"M12 18h.01\"/>",
 "car":"<path d=\"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2\"/><circle cx=\"7\" cy=\"17\" r=\"2\"/><path d=\"M9 17h6\"/><circle cx=\"17\" cy=\"17\" r=\"2\"/>",
 "heart":"<path d=\"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5\"/>",
 "bag":"<path d=\"M16 10a4 4 0 0 1-8 0\"/><path d=\"M3.103 6.034h17.794\"/><path d=\"M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z\"/>",
 "bolt":"<path d=\"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z\"/>",
 "play":"<path d=\"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z\"/>",
 "briefcase":"<path d=\"M12 12h.01\"/><path d=\"M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2\"/><path d=\"M22 13a18.15 18.15 0 0 1-20 0\"/><rect width=\"20\" height=\"14\" x=\"2\" y=\"6\" rx=\"2\"/>",
 "coin":"<path d=\"M13.744 17.736a6 6 0 1 1-7.48-7.48\"/><path d=\"M15 6h1v4\"/><path d=\"m6.134 14.768.866-.5 2 3.464\"/><circle cx=\"16\" cy=\"8\" r=\"6\"/>",
 "plane":"<path d=\"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z\"/>",
 "transfer":"<path d=\"M8 3 4 7l4 4\"/><path d=\"M4 7h16\"/><path d=\"m16 21 4-4-4-4\"/><path d=\"M20 17H4\"/>",
 "bank":"<path d=\"M10 18v-7\"/><path d=\"M11.12 2.198a2 2 0 0 1 1.76.006l7.866 3.847c.476.233.31.949-.22.949H3.474c-.53 0-.695-.716-.22-.949z\"/><path d=\"M14 18v-7\"/><path d=\"M18 18v-7\"/><path d=\"M3 22h18\"/><path d=\"M6 18v-7\"/>",
 "users":"<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"/><path d=\"M16 3.128a4 4 0 0 1 0 7.744\"/><path d=\"M22 21v-2a4 4 0 0 0-3-3.87\"/><circle cx=\"9\" cy=\"7\" r=\"4\"/>",
 "sun":"<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2\"/><path d=\"M12 20v2\"/><path d=\"m4.93 4.93 1.41 1.41\"/><path d=\"m17.66 17.66 1.41 1.41\"/><path d=\"M2 12h2\"/><path d=\"M20 12h2\"/><path d=\"m6.34 17.66-1.41 1.41\"/><path d=\"m19.07 4.93-1.41 1.41\"/>",
 "moon":"<path d=\"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401\"/>",
 "trash":"<path d=\"M10 11v6\"/><path d=\"M14 11v6\"/><path d=\"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6\"/><path d=\"M3 6h18\"/><path d=\"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\"/>",
 "wifi":"<path d=\"M12 20h.01\"/><path d=\"M2 8.82a15 15 0 0 1 20 0\"/><path d=\"M5 12.859a10 10 0 0 1 14 0\"/><path d=\"M8.5 16.429a5 5 0 0 1 7 0\"/>",
 "water":"<path d=\"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z\"/><path d=\"M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97\"/>",
 "gas":"<path d=\"M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0v-6.998a2 2 0 0 0-.59-1.42L18 5\"/><path d=\"M14 21V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v16\"/><path d=\"M2 21h13\"/><path d=\"M3 9h11\"/>",
 "train":"<path d=\"M8 3.1V7a4 4 0 0 0 8 0V3.1\"/><path d=\"m9 15-1-1\"/><path d=\"m15 15 1-1\"/><path d=\"M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Z\"/><path d=\"m8 19-2 3\"/><path d=\"m16 19 2 3\"/>",
 "bike":"<circle cx=\"18.5\" cy=\"17.5\" r=\"3.5\"/><circle cx=\"5.5\" cy=\"17.5\" r=\"3.5\"/><circle cx=\"15\" cy=\"5\" r=\"1\"/><path d=\"M12 17.5V14l-3-3 4-3 2 3h2\"/>",
 "pet":"<circle cx=\"11\" cy=\"4\" r=\"2\"/><circle cx=\"18\" cy=\"8\" r=\"2\"/><circle cx=\"20\" cy=\"16\" r=\"2\"/><path d=\"M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z\"/>",
 "coffee":"<path d=\"M10 2v2\"/><path d=\"M14 2v2\"/><path d=\"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1\"/><path d=\"M6 2v2\"/>",
 "food":"<path d=\"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2\"/><path d=\"M7 2v20\"/><path d=\"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7\"/>",
 "fitness":"<path d=\"M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z\"/><path d=\"m2.5 21.5 1.4-1.4\"/><path d=\"m20.1 3.9 1.4-1.4\"/><path d=\"M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z\"/><path d=\"m9.6 14.4 4.8-4.8\"/>",
 "shirt":"<path d=\"M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z\"/>",
 "medical":"<path d=\"M4 9a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h4a1 1 0 0 1 1 1v4a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-4a1 1 0 0 1 1-1h4a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-4a1 1 0 0 1-1-1V4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4a1 1 0 0 1-1 1z\"/>",
 "book":"<path d=\"M12 7v14\"/><path d=\"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z\"/>",
 "baby":"<path d=\"M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5\"/><path d=\"M15 12h.01\"/><path d=\"M19.38 6.813A9 9 0 0 1 20.8 10.2a2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1\"/><path d=\"M9 12h.01\"/>",
 "tools":"<path d=\"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z\"/>",
 "internet":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20\"/><path d=\"M2 12h20\"/>",
 "music":"<path d=\"M9 18V5l12-2v13\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"18\" cy=\"16\" r=\"3\"/>",
 "game":"<line x1=\"6\" x2=\"10\" y1=\"11\" y2=\"11\"/><line x1=\"8\" x2=\"8\" y1=\"9\" y2=\"13\"/><line x1=\"15\" x2=\"15.01\" y1=\"12\" y2=\"12\"/><line x1=\"18\" x2=\"18.01\" y1=\"10\" y2=\"10\"/><path d=\"M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z\"/>",
 "monitor":"<rect width=\"20\" height=\"14\" x=\"2\" y=\"3\" rx=\"2\"/><line x1=\"8\" x2=\"16\" y1=\"21\" y2=\"21\"/><line x1=\"12\" x2=\"12\" y1=\"17\" y2=\"21\"/>",
 "insurance":"<path d=\"M12 13v7a2 2 0 0 0 4 0\"/><path d=\"M12 2v2\"/><path d=\"M20.992 13a1 1 0 0 0 .97-1.274 10.284 10.284 0 0 0-19.923 0A1 1 0 0 0 3 13z\"/>",
 "tax":"<path d=\"M12 17V7\"/><path d=\"M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8\"/><path d=\"M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z\"/>",
 "parking":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"/><path d=\"M9 17V7h4a3 3 0 0 1 0 6H9\"/>",
 "clean":"<path d=\"m11 10 3 3\"/><path d=\"M6.5 21A3.5 3.5 0 1 0 3 17.5a2.62 2.62 0 0 1-.708 1.792A1 1 0 0 0 3 21z\"/><path d=\"M9.969 17.031 21.378 5.624a1 1 0 0 0-3.002-3.002L6.967 14.031\"/>",
 "calendar":"<path d=\"M8 2v4\"/><path d=\"M16 2v4\"/><rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\"/><path d=\"M3 10h18\"/><path d=\"M8 14h.01\"/><path d=\"M12 14h.01\"/><path d=\"M16 14h.01\"/><path d=\"M8 18h.01\"/><path d=\"M12 18h.01\"/><path d=\"M16 18h.01\"/>",
 "vacation":"<path d=\"M13 8c0-2.76-2.46-5-5.5-5S2 5.24 2 8h2l1-1 1 1h4\"/><path d=\"M13 7.14A5.82 5.82 0 0 1 16.5 6c3.04 0 5.5 2.24 5.5 5h-3l-1-1-1 1h-3\"/><path d=\"M5.89 9.71c-2.15 2.15-2.3 5.47-.35 7.43l4.24-4.25.7-.7.71-.71 2.12-2.12c-1.95-1.96-5.27-1.8-7.42.35\"/><path d=\"M11 15.5c.5 2.5-.17 4.5-1 6.5h4c2-5.5-.5-12-1-14\"/>",
 "building":"<path d=\"M10 12h4\"/><path d=\"M10 8h4\"/><path d=\"M14 21v-3a2 2 0 0 0-4 0v3\"/><path d=\"M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2\"/><path d=\"M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16\"/>",
 "warning":"<path d=\"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3\"/><path d=\"M12 9v4\"/><path d=\"M12 17h.01\"/>",
 "success":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"m9 12 2 2 4-4\"/>",
 "danger":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><line x1=\"12\" x2=\"12\" y1=\"8\" y2=\"12\"/><line x1=\"12\" x2=\"12.01\" y1=\"16\" y2=\"16\"/>",
 "more":"<circle cx=\"12\" cy=\"12\" r=\"1\"/><circle cx=\"19\" cy=\"12\" r=\"1\"/><circle cx=\"5\" cy=\"12\" r=\"1\"/>",
 "plus":"<path d=\"M5 12h14\"/><path d=\"M12 5v14\"/>",
 "chevron":"<path d=\"m9 18 6-6-6-6\"/>",
 "reset":"<path d=\"M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\"/><path d=\"M3 3v5h5\"/><path d=\"M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16\"/><path d=\"M16 16h5v5\"/>"
};
icon=function(key,size=20){
 const path=Object.hasOwn(plannerIconPaths,key)?plannerIconPaths[key]:plannerIconPaths.coin;
 return '<svg class="fp-original-icon" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+path+'</svg>';
};

tabs.splice(0,tabs.length,['overview','home','Übersicht'],['plan','sliders','Plan'],['distribute','wallet','Konten'],['reserve','shield','Polster']);
pages.overview=['','Übersicht',''];
pages.plan=['','Plan',''];
pages.distribute=['','Konten',''];
pages.reserve=['','Polster',''];
const budgetItems=[
 ['e','Essentials','Alltag','home'],['s','Safety','Notgroschen','shield'],
 ['r','Lifestyle','Freizeit','gift'],['g','Wealth','Sparen und Anlegen','trend']
];
const budgetTone=['var(--fp-ink)','var(--fp-tone-2)','var(--fp-tone-3)','var(--fp-tone-4)','var(--fp-tone-5)'];
for(const [i,[key]] of budgetItems.entries())C[key]=budgetTone[i];

function planPercent(amount,total){return Math.max(0,Math.min(100,total>0?amount/total*100:0));}
function planSegments(parts,total){
 return '<div class="fp-segment" role="img" aria-label="'+esc(parts.map(p=>p.name+': '+euro(p.amount)).join(', '))+'">'+
 parts.map((p,i)=>p.amount>0?'<span style="width:'+planPercent(p.amount,total)+'%;background:'+budgetTone[i]+'"></span>':'').join('')+'</div>';
}
function planLegend(parts,total){
 return '<ul class="fp-legend">'+parts.map((p,i)=>'<li><span><i style="background:'+budgetTone[i]+'"></i>'+esc(p.name)+'</span><b>'+number(planPercent(p.amount,total))+' %</b></li>').join('')+'</ul>';
}
function planBudgetNotice(x){
 const cents=value=>Math.round(value*100),shift=cents(x.transfer);
 if(!shift){
  if(x.free>=-.005)return '';
  return planNotice('danger','Budgets überplant',euro(-x.free)+' fehlen zusammen in Essentials und Wealth.');
 }
 const saving=shift<0,amount=Math.abs(shift),from=saving?'Essentials':'Wealth',to=saving?'Wealth':'Essentials',donor=saving?'e':'g';
 const available=Math.max(0,cents(x.original[donor]-x.spent[donor]));
 const missing=Math.max(0,amount-available);
 if(missing>0){
  return planNotice('danger',to+' braucht '+euro(amount/100)+' mehr',
   'In '+from+' sind '+euro(available/100)+' frei. '+euro(missing/100)+' fehlen.');
 }
 if(saving){
  return planNotice('success',euro(amount/100)+' mehr für Wealth',
   'Aus freien Essentials-Mitteln. '+euro(Math.max(0,x.remain.e))+' bleiben dort frei.');
 }
 return planNotice('warning',euro(amount/100)+' aus Wealth für Essentials',
  'Für Wealth bleiben '+euro(x.b.g)+' Budget.');
}
function planNotice(severity,title,copy){
 return '<div class="fp-budget-notice fp-notice-'+severity+'" data-budget-notice="'+severity+'" role="status">'+icon(severity,19)+
  '<div><strong>'+esc(title)+'</strong><p>'+esc(copy)+'</p></div></div>';
}
function plannerRow({title,sub,value,symbol,target,section,extra=''}){
 return '<button type="button" class="fp-row'+(extra?' '+extra:'')+'" data-tab="'+target+'"'+(section?' data-plan-section="'+section+'"':'')+'>'+
  '<span class="fp-row-icon">'+icon(symbol,20)+'</span><span class="fp-row-copy"><strong>'+esc(title)+'</strong><small>'+esc(sub)+'</small></span>'+
  '<span class="fp-row-tail"><b class="fp-row-value">'+esc(value)+'</b>'+icon('chevron',15)+'</span></button>';
}
function plannerBudgetRow(x,key,title,caption,symbol){
 const safety=key==='s',remaining=x.remain[key],over=remaining<-.005;
 const sub=safety?(x.distributing?'Aufgeteilt auf Lifestyle und Wealth':'Für deinen Notgroschen'):
  over?euro(-remaining)+' fehlen':caption+' · '+euro(Math.max(0,remaining))+' frei';
 return plannerRow({title,sub,value:euro(x.b[key]),symbol,target:safety?'reserve':'plan',section:safety?'':key==='g'?'etf':'alltag',extra:'fp-budget-row'+(over?' fp-row-over':'')});
}
overview=function(x){
 const actual=actualAllocation(x),target=budgetItems.map(([k,n])=>({name:n,amount:x.original[k]}));
 const monthLabel=new Intl.DateTimeFormat('de-DE',{month:'long'}).format(new Date());
 const shortage=x.free<-.005;
 return '<section class="fp-hero" aria-label="Monatsübersicht">'+
  '<p class="fp-kicker">'+esc(monthLabel)+' · '+(shortage?'Überplant':'Noch unverplant')+'</p>'+
  '<p class="fp-hero-value'+(shortage?' negative':'')+'">'+euro(Math.abs(x.free))+'</p>'+
  '<div class="fp-hero-meta"><span>'+euro(x.income)+' Einkommen</span>'+(x.free>.005?'<span class="fp-hero-accent">JUHUU 🐭</span>':'')+'</div>'+
  planSegments(actual.parts,actual.denom)+
  '<div class="fp-hero-actions"><button type="button" class="primary" data-tab="plan" data-plan-section="alltag" aria-label="Plan bearbeiten">Bearbeiten</button><button type="button" class="secondary" data-tab="distribute">Konten</button></div></section>'+
  '<section class="fp-panel" aria-labelledby="budget-section-title"><h2 id="budget-section-title" class="fp-section-heading">Budgets</h2>'+
  '<div class="fp-budget-list">'+budgetItems.map(args=>plannerBudgetRow(x,...args)).join('')+'</div>'+planBudgetNotice(x)+
  (x.remain.r<-.005?planNotice('danger','Lifestyle überplant',euro(-x.remain.r)+' fehlen im Budget.'):'')+
  '<details id="pocket-allocation" class="fp-detail"><summary>Budgetaufteilung</summary><div class="fp-detail-body"><div class="fp-allocation-grid">'+
  '<div><h3>Ziel</h3>'+planSegments(target,x.income)+planLegend(target,x.income)+'</div>'+
  '<div><h3>Aktuell</h3>'+planSegments(actual.parts,actual.denom)+planLegend(actual.parts,actual.denom)+'</div></div>'+
  '<p class="tiny">Lifestyle ist voll reserviert. '+(actual.used>x.income?'Die Anteile beziehen sich auf den verplanten Betrag.':'Anteile am Monatseinkommen.')+'</p></div></details></section>'+
  '<section class="fp-panel" aria-labelledby="savings-section-title"><h2 id="savings-section-title" class="fp-section-heading">Sparziele</h2>'+
  plannerRow({title:'Notgroschen',sub:'Ziel '+euro(x.target),value:euro(state.reserve),symbol:'shield',target:'reserve'})+
  plannerRow({title:'ETF-Sparplan',sub:euro(state.rate)+' monatlich',value:euro(state.portfolio),symbol:'trend',target:'plan',section:'etf'})+
  plannerRow({title:'Altersvorsorge',sub:'Monatlicher Eigenbeitrag',value:euro(state.retirement.rate),symbol:'heart',target:'plan',section:'vorsorge'})+
  '</section>';
};

let planSection='alltag';
plan=function(x){
 const subnav='<nav class="fp-plan-tabs" aria-label="Planungsbereiche">'+[['alltag','Alltag'],['etf','ETF & Anlagen'],['vorsorge','Altersvorsorge']].map(([key,title])=>
  '<button type="button" data-plan-section="'+key+'" aria-pressed="'+(planSection===key)+'">'+title+'</button>').join('')+'</nav>';
 const body=planSection==='etf'?etfCard()+listCard('growth','Weitere Anlagen','',expenseSum(state.growth)):
  planSection==='vorsorge'?retirementCard():listCard('incomes','Einkommen','',x.income)+
  listCard('essentials','Essentials','Alltag',x.spent.e)+listCard('rewards','Lifestyle','Freizeit und Raten',x.spent.r);
 return subnav+'<div class="fp-plan-grid">'+body+'</div>';
};

// Choose the Plan subsection before the main navigation click handler runs.
document.addEventListener('click',function(event){
 const button=event.target.closest('button');
 if(!button||!state||window.Vault?.locked)return;
 if(button.dataset.action==='confirmclear')planSection='alltag';
 if(['alltag','etf','vorsorge'].includes(button.dataset.planSection)){
  planSection=button.dataset.planSection;
  if(!button.dataset.tab){render();document.querySelector('.fp-plan-tabs [aria-pressed="true"]')?.focus();}
 }
},true);
document.addEventListener('keydown',function(event){
 const options=document.getElementById('app-options');
 if(event.key==='Escape'&&options?.open&&options.contains(event.target)){
  options.open=false;options.querySelector('summary')?.focus();
 }
});
// Close the menu before the security handler intercepts clicks on protection and export.
window.addEventListener('click',function(event){
 const options=document.getElementById('app-options');
 if(!options?.open)return;
 if(!options.contains(event.target)){options.open=false;return;}
 if(event.target.closest('button')){
  options.open=false;
  options.querySelector('summary')?.focus();
 }
},true);
const plannerCoreRender=render;
render=function(){
 if(!state||window.Vault?.locked)return;
 if(!Object.hasOwn(pages,tab))tab='overview';
 document.documentElement.dataset.page=tab;
 plannerCoreRender();
 for(const [id,key] of [['options-icon','more'],['fp-security-icon','shield'],['exporticon','download'],['importicon','upload'],['fp-reset-icon','reset']]){
  const el=document.getElementById(id);if(el)el.innerHTML=icon(key,18);
 }
};
render();
