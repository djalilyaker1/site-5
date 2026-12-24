// Croquis SVG génériques. Les deux façades de chaque volume suivent des points de fuite communs.
(() => {
  const paper = '#0d1116';
  const glass = '#151d24';
  const shade = '#10161b';
  const num = x => Math.round(x * 10) / 10;
  const point = (x, y) => num(x) + ',' + num(y);
  const path = (d, opacity = 1, weight = 1, fill = 'none') =>
    '<path d="' + d + '" fill="' + fill + '" opacity="' + opacity + '" stroke-width="' + weight + '"/>';
  const line = (a, b, opacity, weight) => path('M' + a + 'L' + b, opacity, weight);
  const poly = (points, fill, alpha = 1, weight = 1) => path('M' + points.join('L') + 'Z', alpha, weight, fill);
  const group = (items, opacity = 1) => '<g opacity="' + opacity + '">' + items.join('') + '</g>';
  const svg = (w, h, items, stretch = false) =>
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" preserveAspectRatio="' +
    (stretch ? 'none' : 'xMidYMax meet') + '" stroke="currentColor" stroke-linejoin="round" fill="none">' + items.join('') + '</svg>';

  function block(x, y, left, right, height, floors, style, horizon, vanishing) {
    const step = height / floors;
    const edges = [];
    for (const side of [-1, 1]) {
      const width = side === -1 ? left : right;
      const escape = side === -1 ? vanishing[0] : vanishing[1];
      const at = (u, storey) => {
        const base = y + step * storey;
        return point(x + side * u, base + (horizon - base) * u / Math.abs(escape - x));
      };
      const panel = (l, r, t, b, color, alpha, stroke) =>
        poly([at(l,t), at(r,t), at(r,b), at(l,b)], color, alpha, stroke);
      const run = (l, r, level, alpha, weight) => line(at(l,level), at(r,level), alpha, weight);
      const elevation = (u, t, b, alpha, weight) => line(at(u,t), at(u,b), alpha, weight);
      const bays = Math.max(3, Math.round(width / (step * .56)));
      const pitch = width / bays;
      const balcony = style === 'terraces' || (style === 'apartments' && side === -1);
      const curtain = style === 'glass' || (style === 'offices' && side === 1);
      const facade = [panel(0, width, 0, floors, side === -1 ? shade : glass, 1, 1)];
      for (let j = 0; j < bays; j++) {
        if (j % 3 === 0) facade.push(panel(j*pitch, (j+1)*pitch, .16, floors, paper, .55, 0));
        facade.push(elevation(j*pitch,.1,floors,curtain ? .87 : .52, .7));
        if (curtain || !(j % 3)) facade.push(elevation((j+.11)*pitch,0,floors,.54,.62));
      }
      for (let i = 0; i < floors; i++) {
        if (balcony) {
          const lip = step * .13;
          facade.push(panel(-lip,width + lip,i,i+.13,shade,1,1.05),
            run(-lip,width + lip,i+.17,.56,.65),
            run(0,width,i+.26,.36,.6),
            panel(-lip,width + lip,i+.67,i+1,glass,.82,.9),
            run(-lip,width + lip,i+.72,.85,.6));
          for (let j = 0; j <= bays; j++) facade.push(elevation(j*pitch-lip,i+.67,i+1,.78,.6));
        } else {
          facade.push(run(0,width,i,.92,.9), run(0,width,i+.09,.7,.6));
          if (!curtain) {
            facade.push(panel(0,width,i+.76,i+1,paper,.9,.8));
            for (let j = 0; j < bays; j+=2) {
              facade.push(panel(j*pitch,(j+.28)*pitch,i+.09,i+.76,paper,1,.7));
            }
          }
        }
      }
      if (curtain) {
        for (let j = 0; j < bays; j+=2) facade.push(elevation(j*pitch,-.06,floors,.82,1.4));
      } else if (style === 'apartments' || style === 'offices') {
        facade.push(panel(width*.72,width*.81,-.07,floors,paper,1,1.05));
        facade.push(elevation(width*.78,-.07,floors,.6,.7));
      }
      facade.push(panel(-step*.12,width + step*.1,-.12,.025,shade,1,1.15),
        run(-step*.12,width + step*.1,-.17,.8,.65),elevation(width,-.12,floors,1,1.15));
      edges.push(group(facade),run(-width*.42,width*1.5,-.12,.62,.6),
        elevation(width,-.9,floors+.56,.57,.55));
    }
    edges.push(line(point(x,y-step*1.5),point(x,y+height+step),.72,.7));
    return group(edges);
  }

  const city = (...args) => block(...args, 905, [78, 2240]);
  const skyline = [
    '<defs><linearGradient id="fade" x2="1" y2="0"><stop stop-color="white" stop-opacity=".12"/><stop offset=".32" stop-color="white" stop-opacity=".06"/><stop offset=".54" stop-color="white" stop-opacity=".62"/><stop offset="1" stop-color="white"/></linearGradient><mask id="depth"><path fill="url(#fade)" stroke="none" d="M0 0h1600v800H0z"/></mask></defs>',
    '<g mask="url(#depth)">',
    group([
      path('M395 834 1620 27M451 846 1588 170M666 840 1625 417M1650 89 1171 0M764 0V800M792 308V800M732 508H1600M673 742H1600M897 0V800M1555 20V800M875 108H1600'),
      path('M867 108h24m-12-12v24m663 388h26m-13-13v26M661 742h24m-12-12v24',1,2),
      '<path d="M1525 0v800M0 693h1600M0 711h1600M817 159h783M971 0v800" stroke-dasharray="7 9"/>'
    ],.23),
    group([block(68,418,185,244,485,10,'apartments',905,[-515,1510]), city(310,607,138,110,262,7,'glass')],.46),
    group([city(638,590,138,112,321,10,'offices'), city(895,428,160,165,487,12,'glass'),
      city(1150,270,252,138,704,15,'apartments'), city(1370,181,135,160,730,16,'glass')],.24),
    group([city(1483,69,240,247,872,13,'terraces')],.44),
    group([city(520,720,140,230,223,6,'terraces'),city(792,584,124,124,343,7,'apartments'),
      city(989,652,140,192,266,6,'offices'),city(1283,608,220,142,282,5,'terraces')],.39),
    '</g>'
  ];
  document.querySelector('.skyline').innerHTML = svg(1600,800,skyline,true);

  const study = (...args) => block(...args, 236, [-142,645]);
  const scenes = {
    kouba: [study(162,95,93,142,177,5,'terraces'),study(279,44,114,108,231,7,'apartments')],
    belvedere: [study(300,71,57,52,200,7,'glass'),study(211,37,94,71,234,8,'offices'),study(210,187,152,197,82,2,'glass')],
    residence: [study(235,73,137,104,190,5,'terraces'),study(132,132,67,55,144,4,'apartments'),study(307,148,63,82,134,4,'apartments')]
  };
  for (const drawing of document.querySelectorAll('.drawing')) {
    drawing.innerHTML = svg(460,270,[
      '<path d="M49 24v235M412 24v235M17 49h428M20 239h420M230 18v250" stroke-dasharray="3 5" opacity=".4" stroke-width=".8"/>',
      path('M42 49h14m-7-7v14M405 49h14m-7-7v14M20 238h420M35 242h390',.74,.8),
      group(scenes[drawing.dataset.design], .9)
    ]);
  }
})();
