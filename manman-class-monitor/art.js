/* Original vector illustrations for the class diary. */
window.ClassArt = (() => {
  const line='stroke="#473f38" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"';
  const svg=(v,s)=>'<svg aria-hidden="true" focusable="false" viewBox="'+v+'" xmlns="http://www.w3.org/2000/svg">'+s+'</svg>';
  const book=svg('0 0 48 48','<g '+line+'><path fill="#ffda91" d="M7 8q11-3 17 3 9-5 17-2l-1 28q-9-1-17 4-8-5-17-3z"/><path fill="#fff2cc" d="m11 5 13 3 13-4-1 28-13 5-13-4z"/><path fill="none" d="m24 8-1 28m-9-23 6 2m-6 6 5 1m8-9 6-2m-6 9 6-2"/></g>');
  const sprig='<g stroke="#477958" stroke-width="2" fill="#7e9762"><path fill="none" d="M0 0q1-18 11-29"/><path d="M3-9q-15-2-12-12 11 1 12 12m2-8q-8-6-5-14 8 3 5 14m1 4q14-9 18-3-3 8-18 8m4-17q2-13 9-11 3 6-9 11"/></g>';
  const cloud=(x,y,s)=>'<path transform="translate('+x+' '+y+') scale('+s+')" d="M0 20q5-9 17-6 4-18 22-11 7-9 18-1 5 4 6 10 15-1 19 7z" fill="#fff9df"/>';
  const pine=(x,y,s,color)=>'<g transform="translate('+x+' '+y+') scale('+s+')"><path d="M0 3v57" stroke="#816d53" stroke-width="6"/><path d="M0-45-21-7h9l-21 29q27 10 64 0L12-6h9z" fill="'+color+'"/></g>';
  const windows=(x,y,n)=>Array.from({length:n},(_,i)=>'<g transform="translate('+(x+i*31)+' '+y+')"><rect width="18" height="24" rx="2" fill="#5d8f8c" stroke="#655846" stroke-width="1.5"/><path d="M9 1v22M1 11h16" stroke="#ffecc3" stroke-width="2"/></g>').join('');
  function kid(x,y,s,type,shirt,skin) {
    const hair=['#55443c','#483d39','#654539'][type];
    const face='<path d="M-24-53q0-29 26-28 24 2 23 31 0 25-22 28-22-1-27-31z" fill="'+skin+'"/><path fill="'+hair+'" d="'+[
      'M-25-46q-8-33 14-40 20-8 34 8 7 10 3 29-8-8-12-21-9 13-36 15z',
      'M-25-45q-9-26 1-35l-6-1 11-8-1-7 10 7q21-7 33 9 9 11 4 29l-9-13-4 7-7-13q-9 10-26 10z',
      'M-24-43q-10-32 7-43 24-13 41 8 10 19 3 37l-7-11-4-17-5 11-3-7-6 9-3-6q-7 6-17 7z'
    ][type]+'"/><g fill="#493d35" stroke="none"><ellipse cx="-8" cy="-48" rx="2.1" ry="3.3"/><ellipse cx="11" cy="-48" rx="2.1" ry="3.3"/></g><g fill="#e39c83" stroke="none"><ellipse cx="-16" cy="-40" rx="5" ry="2.8"/><ellipse cx="17" cy="-39" rx="5" ry="2.8"/></g><path d="M-3-39q5 6 11-1" fill="none" stroke-width="1.8"/>';
    const tails=type===0?'<g fill="'+hair+'"><path d="M-17-67q-13-20-24-6-4 12 10 26l6 9q8-16-1-28z"/><path d="M18-69q16-18 24-1 4 10-7 23l-9 6q-7-16 4-25z"/></g><g fill="#dd805f"><circle cx="-25" cy="-68" r="4"/><circle cx="25" cy="-68" r="4"/></g>':'';
    return '<g transform="translate('+x+' '+y+') scale('+s+')" '+line+'><ellipse cx="1" cy="68" rx="32" ry="6" fill="#60794d" opacity=".28" stroke="none"/><path fill="#656878" d="m-17 23 16 1 1 31-12 4zM3 25l15-2 5 32-12 2z"/><path fill="#433f4f" d="m-13 55 14-1q3 4-1 10l-23 2q-3-5 10-11zm24-1 13-2q0 5 8 8l1 5-21-1z"/><rect x="-27" y="-22" width="24" height="50" rx="8" fill="#dc9559"/><path fill="'+shirt+'" d="M-12-26q11-5 25 0 10 3 17 15l-10 7 2 31q-20 8-42-1l2-28-10-5q5-14 16-19z"/><path fill="#fff2cf" d="m-10-25 11-2 13 1-5 10-8-6-6 7z"/><path fill="#db735d" d="m1-21 4 3-3 11-4-2z"/><path d="M-27-9q-8 17-5 23 5 7 11-1l4-15" fill="'+skin+'"/>'+tails+face+
    (type===0?'<g transform="rotate(-11)"><path fill="#f2c16b" d="M4-6h23v30H4z"/><path d="M9 1h12m-12 5h8" stroke="#a17e4a"/></g><path fill="'+skin+'" d="M29-12q9 12 2 20-7 7-21 6-8-3-4-8l15-2-2-9z"/>':'<path fill="'+skin+'" d="m28-12 6 13 9-5q6-3 8 2 1 5-6 9-9 7-14 5-6-3-13-15z"/>')+'</g>';
  }
  const scene=svg('0 0 540 292',
    '<defs><pattern id="dotsSc" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx=".9" cy=".9" r=".7" fill="#546354" opacity=".27"/></pattern></defs>'+
    '<path fill="#f5dfaf" d="M12 200Q-4 129 62 113q29-49 95-47 41-62 121-42 68-44 128 12 94-6 112 76 28 55-11 110z"/>'+
    '<circle cx="383" cy="67" r="25" fill="#f4ba62"/><g stroke="#d9a04d" stroke-width="2" stroke-linecap="round"><path d="m383 31 1-6m27 19 5-4m1 28 7 1m-67-23-5-4"/></g>'+
    cloud(63,85,.6)+cloud(204,45,.55)+cloud(424,73,.78)+
    '<path d="M14 183q25-49 61-38 32-57 82-24 65-19 105 17 64-61 138-28 84-25 126 69v33H14z" fill="#b9c18d"/><path d="M13 194q66-37 140-23 102-8 160 8 155-37 214 3v42L20 229z" fill="#8ca878"/>'+
    pine(62,150,.68,'#729175')+pine(455,148,.55,'#799977')+pine(484,147,.83,'#61866d')+
    '<g transform="translate(57 55)" '+line+'><path d="M31 92h235v64H31z" fill="#edc693"/><path d="m20 92 21-27h221l15 27z" fill="#ba7359"/><path d="M22 94h254" stroke="#865740" stroke-width="4"/>'+windows(44,106,3)+windows(191,106,2)+
    '<path d="M108 63h73v95h-73z" fill="#f7dca6"/><path d="m99 64 46-39 46 39z" fill="#a95f4f"/><path d="m111 65 34-28 32 28" fill="none" stroke="#d79369"/><circle cx="144" cy="78" r="13" fill="#fff1cc"/><path d="M144 69v9l6 3" fill="none"/><path d="M129 151v-28q14-25 31 0v28z" fill="#59827e"/><path d="M145 126v22" stroke="#ead4a5"/><path d="M145 25V4" fill="none"/><path d="M146 4q10-6 22 0-8 7-22 7z" fill="#de8263"/></g>'+
    '<path d="M9 211q51-39 107-13 87-10 155 6 110-35 188-19 54 5 76 37-13 41-112 45-149 15-283 3Q17 271 9 235z" fill="#91aa77"/><path d="M24 238q79 7 134-16t99-20q-35 21-69 43-24 17-56 26-71-3-108-33z" fill="#e6bf88"/><path d="M327 237q79-20 157-11" fill="none" stroke="#709366" stroke-width="2"/><path d="M9 221q57-27 113-17l-11 12Q40 217 9 235zm176 34q162 21 318-14-34 39-195 34-74 0-123-5z" fill="url(#dotsSc)"/>'+
    kid(290,188,.78,1,'#86aaa1','#eab992')+kid(400,201,.73,2,'#e3aa84','#f5cfaa')+kid(339,201,.96,0,'#e6af64','#f4c99f')+
    '<g transform="translate(75 247)">'+sprig+'</g><g transform="translate(475 251) scale(.8)">'+sprig+'</g><g fill="#fff1be" stroke="#b69151" stroke-width="1.2"><path d="m44 230 3-6 3 5 5 2-5 2-3 5-2-6-4-2zm397 16 3-5 3 4 4 2-4 1-3 5-2-5-4-1z"/></g>'+
    '<g transform="translate(406 32) rotate(-10)" '+line+'><path fill="#fff7d8" d="m0 0 47-9-21 25-10-10-8 4z"/><path d="m16 6 23-11-29 15" fill="none"/></g><path d="M402 38q-32-11-46 3t-5 16q11-1 3-11-13-9-28 2" fill="none" stroke="#8f9181" stroke-dasharray="4 5" stroke-width="1.5"/>');
  const motifs={
    schedule:'<path fill="#9fb9a7" d="m33 20 77-8 6 62-76 8z"/><g transform="rotate(5 82 47)"><rect x="46" y="12" width="75" height="60" rx="4" fill="#fff4d5"/><path d="M46 26h75V17q0-5-5-5H51q-5 0-5 4z" fill="#83a99c"/><g stroke="#8d9782" stroke-width="1"><path d="M53 38h60m-60 12h60m-59 12h60m-39-30v32m20-32v32"/></g><g stroke-width="4"><path d="M58 8v9m17-10v10M94 7v10m15-10v10"/></g><path d="m57 45 4 3 7-7m12 16 4 3 6-7" fill="none" stroke="#428075"/></g><g transform="rotate(30 125 45)"><path d="M122 14h8v51l-4 9-4-9z" fill="#e6ac62"/><path d="M122 62h8l-4 12z" fill="#fae3b3"/></g>',
    shop:'<g transform="rotate(-13 63 45)"><path d="M25 32h59v43H25z" fill="#d48273"/><path d="M28 26h60v42H28z" fill="#8bada3"/><path d="M32 20h62v42H32z" fill="#efbe7a"/><path d="M38 26h49v29H38z" fill="#fff2ce" stroke-dasharray="3 3"/><path d="m56 42 7-7 6 5 8-7-3 16-20 2z" fill="#8da38e"/></g><g transform="translate(102 23) rotate(15)"><rect width="15" height="46" rx="4" fill="#f6ecd2"/><path d="M0 7h15V0H0z" fill="#95aa9c"/><path d="M0 32h15v8H0z" fill="#e19e6e"/></g><g fill="#efbd64"><ellipse cx="111" cy="67" rx="16" ry="9"/><ellipse cx="111" cy="63" rx="16" ry="9"/><ellipse cx="129" cy="55" rx="13" ry="8"/></g><path fill="none" stroke="#ae824b" d="M107 63h8m10-8h8"/>',
    route:'<path fill="#f8efcc" d="m24 23 32-10 34 10 37-9 8 51-39 10-34-10-32 9z"/><path fill="#c2cca1" d="m56 13 34 10 6 52-34-10z"/><path fill="none" stroke="#9cafa1" d="m35 35 24-8 28 10 25-8m-61 28 8-23 16 2 5 16 16 2 21-7"/><path d="M44 54q10-21 25-9t34-5" fill="none" stroke="#b87555" stroke-dasharray="3 4"/><circle cx="43" cy="55" r="4" fill="#719687"/><path fill="#d78169" d="M97 27q-5-12 6-15 11-2 13 8 1 7-8 20z"/><circle cx="106" cy="22" r="3" fill="#ffe6ae"/>'
  };
  const art=k=>svg('0 0 160 88','<ellipse cx="80" cy="73" rx="56" ry="7" fill="#685844" opacity=".12"/><g '+line+'>'+motifs[k]+'</g><g fill="#fff9df"><path d="m20 13 2 4 4 1-4 2-2 4-1-4-4-2 4-1zm119 17 2 3 3 1-3 1-2 4-1-3-3-2 3-1z"/></g>');
  return {book,scene,art};
})();
