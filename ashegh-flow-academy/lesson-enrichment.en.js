/* Public general lesson enrichment; no private source references. */
window.AF_LESSON_EXT = Object.freeze({
  "1:0": {
    "title": "Auction, price discovery and real data",
    "text": "Orders and executions are different things. A historical quote chart depicts only the path of displayed prices, not the entire auction process. First record the time and feed type.",
    "check": "Does a Bid/Ask change alone mean a trade occurred? No.",
    "source": "Independent, original public education; hypothetical examples and documented historical evidence in the gallery."
  },
  "1:1": {
    "title": "TPO versus volume at price",
    "text": "TPO counts the presence of price in time intervals; Volume Profile measures weighted activity in each price interval. The number of recorded quotes is not actual executed volume.",
    "check": "With only timestamps and Bid/Ask, what do we actually count? Quote activity.",
    "source": "Independent, original public education; hypothetical examples and documented historical evidence in the gallery."
  },
  "1:2": {
    "title": "Describing balance and expansion",
    "text": "First define a fixed historical window. Define range, expansion and return after observing a closed candle; no price pattern alone guarantees the next trend.",
    "check": "Write down the expansion criterion before viewing what comes next.",
    "source": "Independent, original public education; hypothetical examples and documented historical evidence in the gallery."
  },
  "2:0": {
    "title": "Four prices and feed type",
    "text": "Open is the first, High the highest, Low the lowest and Close the last value in the interval. This edition charts the Bid/Ask midpoint, not execution prices. Each candle has a clearly defined start and end.",
    "check": "Why can two feeds show different High values? Differences in quote samples.",
    "source": "Independent, original public education; hypothetical examples and documented historical evidence in the gallery."
  },
  "2:1": {
    "title": "Wicks and Close",
    "text": "A wick indicates a visited price and Close is the final observation in the interval. Do not treat a long wick alone as evidence of liquidity hunting or a future outcome.",
    "check": "Does a wick crossing always signify a structure break? No.",
    "source": "Independent, original public education; hypothetical examples and documented historical evidence in the gallery."
  },
  "2:2": {
    "title": "Context before labels",
    "text": "Inspect several closed candles before the event, then reveal subsequent candles separately. Pattern names must rely on testable definitions, not visual appeal.",
    "check": "Record the observation rationale before revealing the continuation.",
    "source": "Independent, original public education; hypothetical examples and documented historical evidence in the gallery."
  },
  "3:0": {
    "title": "Pivots and structure",
    "text": "A local high/low is confirmed only after a specified number of candles to its right have closed. The pivot location and the time it becomes known differ.",
    "check": "Is a pivot definitively known during its own candle? No.",
    "source": "Independent, original public education; hypothetical examples and documented historical evidence in the gallery."
  },
  "3:1": {
    "title": "When a swing becomes known",
    "text": "In the example using two left and two right candles, a pivot is recorded after the next two candles close. Only then can it be a reference level.",
    "check": "In Replay do not move the label into the future; record when it became known.",
    "source": "Independent, original public education; hypothetical examples and documented historical evidence in the gallery."
  },
  "3:2": {
    "title": "BOS, CHoCH, MSS",
    "text": "BOS is a valid Close through a confirmed pivot in the direction of structure. CHoCH is the first crossing against prior structure and a sign of changing behavior. MSS is a transition hypothesis with a structure change and displacement; definitions differ among schools. Do not label a single pivot crossing CHoCH/MSS without identifying the prior trend.",
    "check": "Is BOS definitive before the candle closes? No.",
    "source": "Independent, original public education; hypothetical examples and documented historical evidence in the gallery."
  },
  "4:0": {
    "title": "BSL and SSL are hypotheses",
    "text": "Above observed highs, BSL, and below lows, SSL, are hypotheses about where orders might accumulate. A price chart proves neither order inventory nor trader intent.",
    "check": "How does actual order data differ from an observed level?",
    "source": "Independent, original public education; hypothetical examples and documented historical evidence in the gallery."
  },
  "4:1": {
    "title": "Sweep and return",
    "text": "The reference level must already be confirmed. Educational sweep: High/Low crosses the level and Close returns to the previous side. Label only after Close.",
    "check": "Does merely crossing a level prove a returning sweep? No.",
    "source": "Independent, original public education; hypothetical examples and documented historical evidence in the gallery."
  },
  "4:2": {
    "title": "Break acceptance or trap",
    "text": "A Close on the other side is different from a return; inspect subsequent candles under a fixed rule. Do not attribute definitive market intent or future outcomes.",
    "check": "Record a counterexample to a Sweep and explain why.",
    "source": "Independent, original public education; hypothetical examples and documented historical evidence in the gallery."
  },
  "5:0": {
    "title": "Displacement and range",
    "text": "Compare body size and range to prior observations using predefined criteria. A large body does not establish a known institutional order.",
    "check": "What distinguishes range from body?",
    "source": "Independent, original public education; hypothetical examples and documented historical evidence in the gallery."
  },
  "5:1": {
    "title": "FVG geometry",
    "text": "After the third candle closes, if its Low is above the first candle's High, the positive gap is a geometric bullish FVG; the reverse is bearish. Displacement and subsequent contact are separate conditions.",
    "check": "Can a definitive zone be recorded before the third candle closes? No.",
    "source": "Independent, original public education; hypothetical examples and documented historical evidence in the gallery."
  },
  "5:2": {
    "title": "Order Block as a hypothetical zone",
    "text": "Record the zone definition, detection conditions and invalidation from the start. OHLC alone cannot establish that an order by a person or institution remains there.",
    "check": "What data is needed to establish an order? Order/execution data, not OHLC alone.",
    "source": "Independent, original public education; hypothetical examples and documented historical evidence in the gallery."
  },
  "6:0": {
    "title": "Actual VWAP and quote approximation",
    "text": "VWAP = sum of execution price times executed volume divided by total executed volume. HLC3 weighted by quote counts is a quote-activity-weighted mean; it is not equivalent to executed-trade VWAP. Zero volume means no value.",
    "check": "Is tick count an actual trade-volume weight? No.",
    "source": "Independent, original public education; hypothetical examples and documented historical evidence in the gallery."
  },
  "6:1": {
    "title": "AVWAP and recording the anchor",
    "text": "Anchored VWAP uses the same formula from a specified time/event anchor to the observation. In Replay record when the anchor was determined, without shifting future information backward. This chart uses quote-count weights and an educational anchor.",
    "check": "When can an anchor be used? After it has been determined from available information.",
    "source": "Independent, original public education; hypothetical examples and documented historical evidence in the gallery."
  },
  "6:2": {
    "title": "Bands, deviation and limitations",
    "text": "Deviation bands are calculated using a fixed weighting convention and specified window. Differences in feed or volume type affect values; bands are not certain predictions.",
    "check": "Are levels directly comparable if data types change? Not necessarily.",
    "source": "Independent, original public education; hypothetical examples and documented historical evidence in the gallery."
  },
  "7:0": {
    "title": "Four profile types and VPA/TPO differences",
    "text": "Volume-at-price groups activity into price bins; VPA concerns volume and candle movement, while TPO measures time/presence of price in time intervals.",
    "cards": [
      [
        "Session Profile",
        "Session start and end times with a specified time zone."
      ],
      [
        "Fixed Range",
        "Two fixed endpoints for the selected window, recorded before Replay."
      ],
      [
        "Visible Range",
        "Depends on the displayed window; zoom and visible range change the result."
      ],
      [
        "Composite",
        "Aggregation of sessions using the same activity type, units and price bins."
      ],
      [
        "D / P / b / Thin shapes",
        "Roughly balanced, upper concentration, lower concentration and narrow distributions respectively; descriptions only, not predictions."
      ]
    ],
    "check": "Can POC change when Visible Range zoom changes? Yes.",
    "source": "Independent, original public education; hypothetical examples and documented historical evidence in the gallery."
  },
  "7:1": {
    "title": "POC, HVN, LVN and POI",
    "text": "Calculate the count/weight of activity in specified price bins. Record activity type and bin width. The current chart is a quote profile, not actual executed volume.",
    "cards": [
      [
        "POC (Point of Control)",
        "Bin with the most activity; resolve ties with a fixed rule."
      ],
      [
        "HVN (High Volume Node)",
        "A relatively dense peak, under a clear recorded criterion."
      ],
      [
        "LVN (Low Volume Node)",
        "A relatively sparse valley; no universal threshold."
      ],
      [
        "POI (Point of Interest)",
        "An area selected for study with the reason recorded before observing the result; may relate to POC, a node or structure, but is not synonymous with POC."
      ]
    ],
    "check": "Is every POI the same as POC? No.",
    "source": "Independent, original public education; hypothetical examples and documented historical evidence in the gallery."
  },
  "7:2": {
    "title": "VAH, VAL, Value Area and sensitivity",
    "text": "Educational 70% method: start from POC and add the adjacent bin with more activity, resolving ties with a fixed rule. Continue until 70% is covered. Lower and upper edges are VAL and VAH. Calculate using only the observed prefix.",
    "cards": [
      [
        "VAH",
        "Upper edge of the Value Area."
      ],
      [
        "VAL",
        "Lower edge of the Value Area."
      ],
      [
        "Sensitivity test",
        "Change bin width or window and compare results; use only one for a repeatable definition."
      ],
      [
        "Quote/trade distinction",
        "With quote counts only, these are quote-activity distribution areas, not established executed volume."
      ]
    ],
    "check": "Should Replay show the final profile from the beginning? No.",
    "source": "Independent, original public education; hypothetical examples and documented historical evidence in the gallery."
  },
  "8:0": {
    "title": "Order Flow and input type",
    "text": "Footprint Bid×Ask shows executed price-level volume by aggressor side. DOM contains resting orders that can be changed or canceled. Bid/Ask quotes alone are neither of these.",
    "check": "Does OHLCV supply an actual order book? No.",
    "source": "Independent, original public education; hypothetical examples and documented historical evidence in the gallery."
  },
  "8:1": {
    "title": "Actual Delta and CVD",
    "text": "Delta is aggressive buy execution volume minus aggressive sell execution volume; CVD accumulates Delta from a specified reset. Because the current data is quotes, actual Delta/CVD charts are NOT_EVALUABLE.",
    "check": "What columns are needed? Time, price, executed volume and aggressor side.",
    "source": "Independent, original public education; hypothetical examples and documented historical evidence in the gallery."
  },
  "8:2": {
    "title": "Absorption, Imbalance and required data",
    "text": "Absorption/imbalance are behavioral hypotheses requiring quantitative definitions and executed trade data. Rising tick counts or a static candle cannot establish absorption conclusively.",
    "check": "What do we record without execution data? Insufficient evidence.",
    "source": "Independent, original public education; hypothetical examples and documented historical evidence in the gallery."
  },
  "9:0": {
    "title": "Opening Range and session times",
    "text": "High and Low of the first N minutes of a defined session become known only when that interval completes. For OTC gold, London/New York study times must be recorded as conventions, not as one exchange's official opening.",
    "check": "Are final High and Low known before the interval ends? No.",
    "source": "Independent, original public education; hypothetical examples and documented historical evidence in the gallery."
  },
  "9:1": {
    "title": "Close, Retest and failed break",
    "text": "After completing the range, describe a break or return using a fixed Close convention and known number of candles. Do not assume its outcome.",
    "check": "How does a wick outside differ from a Close outside?",
    "source": "Independent, original public education; hypothetical examples and documented historical evidence in the gallery."
  },
  "9:2": {
    "title": "5, 15, 30 and 60 minutes",
    "text": "Comparisons require fixed start time and DST handling, exclusion of incomplete data, and a common baseline criterion. Do not compare different windows without normalization.",
    "check": "Is London's UTC time constant in every month? No.",
    "source": "Independent, original public education; hypothetical examples and documented historical evidence in the gallery."
  },
  "10:0": {
    "title": "Testable hypotheses",
    "text": "Define observation and invalidation conditions in advance; a pattern label does not guarantee an outcome.",
    "check": "What is the difference between a hypothesis and a result?",
    "source": "Independent, original public education; hypothetical examples and documented historical evidence in the gallery."
  },
  "10:1": {
    "title": "When evidence becomes known",
    "text": "Sequence evidence using closed data available at the time. Do not use future data in the past.",
    "check": "Why is look-ahead an error?",
    "source": "Independent, original public education; hypothetical examples and documented historical evidence in the gallery."
  },
  "10:2": {
    "title": "Incomplete sources and unknowns",
    "text": "If source or data is insufficient, record UNKNOWN; avoid inventing a rule based only on its name.",
    "check": "What should be written when evidence is unavailable?",
    "source": "Independent, original public education; hypothetical examples and documented historical evidence in the gallery."
  },
  "11:0": {
    "title": "R and educational expectancy",
    "text": "R is the risk unit assumed at the start. Win rate alone is insufficient; expectancy pW−(1−p)L needs specified units, costs and assumptions. Use hypothetical samples or historical records only, not future performance.",
    "check": "Does an 80% win rate necessarily imply profit? No.",
    "source": "Independent, original public education; hypothetical examples and documented historical evidence in the gallery."
  },
  "11:1": {
    "title": "Costs, drawdown and dispersion",
    "text": "Record fees, spread and slippage separately; distinguish drawdown and result distribution from the mean. Do not turn a quoted-price chart into actual execution performance.",
    "check": "Can slippage be measured from historical data without actual execution? Only with suitable assumptions/data.",
    "source": "Independent, original public education; hypothetical examples and documented historical evidence in the gallery."
  },
  "11:2": {
    "title": "Walk-forward and unseen data",
    "text": "First freeze the contract and parameters. Separate training from time-based evaluation. Repeated tuning on test data contaminates the results.",
    "check": "If the rule changes after seeing the result, what must the next data be? An independent test.",
    "source": "Independent, original public education; hypothetical examples and documented historical evidence in the gallery."
  },
  "12:0": {
    "title": "Observation, hypothesis and journal",
    "text": "Write four lines in every analysis: observation, hypothesis, source and possible error. Record unfavorable results too. Do not make sweeping claims from one successful example.",
    "check": "Observation or result first? Observation.",
    "source": "Independent, original public education; hypothetical examples and documented historical evidence in the gallery."
  },
  "12:1": {
    "title": "Gold ounce and Mazaneh: two feeds",
    "text": "OTC XAUUSD quotes and Iranian melted-gold Mazaneh prices are different instruments with different hours, rates, units and influences. Synchronization and conversion require aligned data; do not assume equivalence.",
    "check": "Without aligned timestamps, what do we do? UNKNOWN.",
    "source": "Independent, original public education; hypothetical examples and documented historical evidence in the gallery."
  },
  "12:2": {
    "title": "Active review and version control",
    "text": "Explain using the Feynman method, give an example from memory, then revisit the answer card. Record new strategy versions with changes, data, costs and results. Keep educational progress separate from hypothetical results.",
    "check": "Freeze one rule before revealing more data.",
    "source": "Independent, original public education; hypothetical examples and documented historical evidence in the gallery."
  }
});
(function(){
 "use strict";
 const node=(t,c,txt)=>{const n=document.createElement(t);if(c)n.className=c;if(txt)n.textContent=txt;return n};
 function box(ch,i){
  const r=window.AF_LESSON_EXT[ch+':'+i];if(!r)return null;
  const panel=node('section','enrichment-box');panel.setAttribute('aria-label','Source-based lesson enrichment');
  panel.append(node('p','eyebrow','Extended lesson · source and evidence'),node('h3','',r.title),node('p','',r.text));
  if(r.cards){const grid=node('div','enrichment-grid');for(const [name,body] of r.cards){const item=node('article','enrichment-card');item.append(node('h4','',name),node('p','',body));grid.append(item)}panel.append(grid)}
  const recall=node('details','enrichment-recall');recall.append(node('summary','','Feynman question and active recall'),node('p','',r.check));panel.append(recall);
  const p=node('p','enrichment-source',r.source+' · Original public educational text; no republication of book images.');panel.append(p);
  return panel;
 }
 const previous=enhanceLesson;
 enhanceLesson=function(){
  previous();if(state.mode!=='learn'||!$('#lessonQuiz')||!unlocked(current().id)||!cp(current().id).pre)return;
  const ch=current().id;const reading=$('#workspace')?.querySelector('.lesson-reading');if(reading&&!reading.querySelector('.enrichment-box')){const b=box(ch,state.sub);if(b)reading.append(b)}
  $('#continuousReader')?.querySelectorAll('.reader-copy').forEach((el,i)=>{if(!el.querySelector('.enrichment-box')){const b=box(ch,i);if(b)el.append(b)}});
 };
 const gallery=document.getElementById('gallery-view');
 if(!gallery)return;
 const g=node('section','historical-archive');g.id='historical-archive';
 const head=node('div','historical-archive-head');head.append(node('p','eyebrow','SOURCE-QUALIFIED HISTORICAL STUDIES'),node('h2','','Historical gold chart archive'),node('p','','For independent study, view all sourced examples without unlocking chapters. Mastery still requires sequential lessons and assessments. Every example uses closed candles and historical data, not signals or trade recommendations.'));
 const select=node('select','historical-archive-select');select.id='archive-select';const label=node('label','','Select a historical example');label.htmlFor='archive-select';
 const found=new Map();for(const [key,m] of Object.entries(window.AF_HISTORICAL_CHARTS||{})){const [ch,i]=key.split(':').map(Number);const a=HistoricalChart.record(window.AF_HISTORICAL_CHARTS,ch,i);if(!a)continue; if(!found.has(a.gif))found.set(a.gif,{record:a,label:C.find(x=>x.id===ch).title+' · '+C.find(x=>x.id===ch).sub[i].title});for(const x of a.related||[]){const b=HistoricalChart.record({[key]:x},ch,i);if(b&&!found.has(b.gif))found.set(b.gif,{record:b,label:'Comparing time windows and Composite profiles'})}}
 const entries=Array.from(found.values());
 for(let j=0;j<entries.length;j++){const o=node('option','',entries[j].label);o.value=String(j);select.append(o)}
 const fig=node('figure','historical-media');const img=node('img','historical-image');const cap=node('figcaption','');fig.append(img,cap);
 const controls=node('div','historical-controls');const play=node('button','primary','Play historical GIF');play.type='button';const still=node('button','','Stop / still image');still.type='button';controls.append(play,still);
 const source=node('p','enrichment-source');const link=node('a','','View licensed data source');link.target='_blank';link.rel='noopener noreferrer';
 let selected=0,archiveReady=false;function stop(){if(!archiveReady)return;const r=entries[selected]?.record;if(r)img.src=r.still;play.setAttribute('aria-pressed','false');still.setAttribute('aria-pressed','true')}
 function load(){archiveReady=true;selected=Number(select.value);const r=entries[selected]?.record;if(!r)return;img.alt=entries[selected].label+', '+r.instrument+' M1';cap.textContent=r.caption;source.textContent=r.start+' to '+r.end+' UTC · '+r.license;link.href=r.sourceUrl;stop()}
 play.onclick=()=>{const r=entries[selected]?.record;if(r){img.src=r.gif;play.setAttribute('aria-pressed','true');still.setAttribute('aria-pressed','false')}};still.onclick=stop;select.onchange=load;
 img.addEventListener('error',()=>{cap.textContent='The example file failed to load; playback stopped.';play.disabled=true});img.addEventListener('load',()=>{play.disabled=false});
 if(entries.length){head.append(label,select);g.append(head,fig,controls,source,link);gallery.append(g);let volumeIndex=entries.findIndex(e=>e.record.gif.includes('quote-activity-profile'));if(volumeIndex>=0)select.value=String(volumeIndex);}
 else {g.append(head,node('p','','Verified historical data has not been added yet.'));gallery.append(g)}
 const priorOpen=openView;openView=function(view,opts){if(view!=='gallery')stop();priorOpen(view,opts);if(view==='gallery'&&!archiveReady&&entries.length)load()};
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
 const dash=$('#dashboard');const quick=node('button','primary','View historical chart archive');quick.type='button';quick.onclick=()=>{openView('gallery',{focus:false});g.scrollIntoView({block:'start'})};dash?.querySelector('#historicalCoverage')?.append(quick);
})();
