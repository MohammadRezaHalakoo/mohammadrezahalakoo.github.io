/* English translation of the public, independent educational curriculum. */
window.CURRICULUM = [
  {
    "id": 1,
    "title": "Market Auction and the Nature of Price",
    "en": "Auction & Market Basics",
    "summary": "See price as the outcome of supply, demand and market acceptance, not a prediction.",
    "source": "Original, independent general education; hypothetical examples and identified historical evidence in the gallery.",
    "focus": "Auction, acceptance of value, time versus volume",
    "prereq": "No prerequisite",
    "diagram": "auction",
    "sub": [
      {
        "title": "Auction and Price Discovery",
        "concept": "Price is like a negotiation that is renewed every moment.",
        "technical": "Price results from matching orders and market conditions; hidden orders cannot be identified from candles.",
        "example": "In a hypothetical market, price moves from 100 to 104 and returns to 101.",
        "mistake": "Assuming every move reflects the definite intention of a major participant.",
        "compare": "Price discovery ≠ identifying who placed an order",
        "cardQ": "What does an auction measure?",
        "cardA": "Acceptance or rejection of price, using observable evidence.",
        "question": "What does a price return after discovering a higher level prove?",
        "options": [
          "Seller identities",
          "An observed price change, without proving the cause",
          "Guaranteed profit from the return"
        ],
        "correct": 1,
        "application": "Separate observations from hypotheses on a historical chart.",
        "exercise": "Describe 100, 104, 101 in one sentence without attributing intention."
      },
      {
        "title": "Time at Price and Volume at Price",
        "concept": "Spending time near a price is not the same as the number of trades at that price.",
        "technical": "TPO measures the presence of price over time intervals; VAP distributes executed volume by price.",
        "example": "Price A appears in three intervals; B has 20 trades in one interval.",
        "mistake": "Treating TPO or the number of quote changes as actual volume.",
        "compare": "TPO is time-based; VAP is based on executed trades",
        "cardQ": "Is TPO volume?",
        "cardA": "No; it has a different unit of measurement.",
        "question": "What information is essential for actual VAP?",
        "options": [
          "Number of candles",
          "Time of first price",
          "Executed volume at each price"
        ],
        "correct": 2,
        "application": "State the data type before choosing a profile.",
        "exercise": "Record time and volume separately for two hypothetical prices."
      },
      {
        "title": "Balance, Expansion and Return",
        "concept": "Markets sometimes move within a range and sometimes move away from it.",
        "technical": "Define a historical range using highs and lows, and define expansion after it is observed.",
        "example": "Range 98–102, followed by a hypothetical close at 103.",
        "mistake": "Calling every wick outside the range a sustained trend.",
        "compare": "Expansion is an event; trend is a sequential pattern",
        "cardQ": "How is balance observed?",
        "cardA": "Repeated movement within a defined range.",
        "question": "What does a single exit from a range show on its own?",
        "options": [
          "An exit event",
          "Guaranteed trend",
          "Definite actual volume"
        ],
        "correct": 0,
        "application": "In replay, define the range before viewing the next candle.",
        "exercise": "Draw two synthetic examples: an exit with continuation and an exit followed by return."
      }
    ],
    "pre": [
      {
        "q": "What does an auction market mean?",
        "options": [
          "Fixed price",
          "Interaction in price discovery",
          "Reliable prediction"
        ],
        "a": 1
      },
      {
        "q": "What unit does TPO represent?",
        "options": [
          "Presence over time",
          "Profit",
          "Definite volume"
        ],
        "a": 0
      },
      {
        "q": "What is a range?",
        "options": [
          "Just one candle",
          "Open order",
          "Area of price movement"
        ],
        "a": 2
      }
    ],
    "exam": [
      {
        "q": "What does more time at level P necessarily mean?",
        "options": [
          "More volume",
          "More presence over time",
          "Institutional buyer"
        ],
        "a": 1
      },
      {
        "q": "What is required after exiting a range to understand continuation?",
        "options": [
          "Subsequent data",
          "Pattern name",
          "A previous label"
        ],
        "a": 0
      },
      {
        "q": "Can OHLC identify traders?",
        "options": [
          "Always",
          "With two candles",
          "No"
        ],
        "a": 2
      }
    ],
    "replay": {
      "question": "Twelve hypothetical candles mostly stayed within 98–102, and the last closed at 103. What happened?",
      "answer": "An observed exit from the previous range; acceptance or persistence is not yet established.",
      "tag": "Balance/Expansion"
    }
  },
  {
    "id": 2,
    "title": "Candlestick Reading and Price Action",
    "en": "Candles & Price Action",
    "summary": "Learn the simple language of charts from candle structure and position in a sequence.",
    "source": "Original, independent general education; hypothetical examples and identified historical evidence in the gallery.",
    "focus": "OHLC, wicks, body, close confirmation",
    "prereq": "Chapter 1",
    "diagram": "candles",
    "sub": [
      {
        "title": "The Four Candle Prices",
        "concept": "Each candle summarizes four prices over an interval.",
        "technical": "O is open, H high, L low and C close; the body is the absolute value of C−O.",
        "example": "O=100, H=105, L=99, C=103: body 3 and range 6.",
        "mistake": "Assuming the order of the high and low touches from OHLC.",
        "compare": "Body measures net direction; range measures price movement",
        "cardQ": "Can OHLC tell you whether the high or low came first?",
        "cardA": "No, suitable intrabar data is needed.",
        "question": "What is the range in the example above?",
        "options": [
          "3",
          "6",
          "5"
        ],
        "correct": 1,
        "application": "Record body length and range as separate features in historical analysis.",
        "exercise": "Calculate range and body for O=101, H=105, L=98, C=99."
      },
      {
        "title": "Wicks and Closes",
        "concept": "A wick shows price reached a level, not that it was accepted there.",
        "technical": "An intrabar crossing differs from a defined close beyond the boundary.",
        "example": "H=104 and C=100 while the boundary was 102.",
        "mistake": "Treating a wick as a confirmed break.",
        "compare": "Wick crossing is a touch; a close beyond is a distinct geometric condition",
        "cardQ": "Does a wick above a level alone qualify as a break?",
        "cardA": "It depends on the definition; assess the close separately.",
        "question": "With boundary 102, which result is correct?",
        "options": [
          "Close above the level",
          "Did not touch level",
          "Touched level and closed below it"
        ],
        "correct": 2,
        "application": "In replay, finalize candle features only after the close.",
        "exercise": "Compare boundary 102 using two different synthetic candles."
      },
      {
        "title": "Sequence and Context",
        "concept": "A candle means something different alongside its predecessors.",
        "technical": "Record context using direction, range and overlap across multiple candles, not just a pattern name.",
        "example": "Three candles with small bodies and substantial overlap within a hypothetical range.",
        "mistake": "Drawing conclusions solely from names such as doji or hammer.",
        "compare": "Candle shape ≠ sequence context",
        "cardQ": "Why is context essential?",
        "cardA": "The same shape can have different research significance in different markets.",
        "question": "What provides better context evidence?",
        "options": [
          "Several candles and prior range boundaries",
          "One candle's color",
          "The Persian name of a pattern"
        ],
        "correct": 0,
        "application": "Use a fixed backward-looking window to describe context.",
        "exercise": "Describe a similar candle in both trending and ranging contexts."
      }
    ],
    "pre": [
      {
        "q": "How many prices does OHLC have?",
        "options": [
          "2",
          "4",
          "6"
        ],
        "a": 1
      },
      {
        "q": "What does a wick show?",
        "options": [
          "Prices visited",
          "Guaranteed profit",
          "Identity of order placer"
        ],
        "a": 0
      },
      {
        "q": "What is candle context?",
        "options": [
          "Theme color",
          "Candle number",
          "Conditions in its surrounding sequence"
        ],
        "a": 2
      }
    ],
    "exam": [
      {
        "q": "If H=110 and L=105, what is the range?",
        "options": [
          "5",
          "105",
          "215"
        ],
        "a": 0
      },
      {
        "q": "H=105 and C=101 relative to level 103?",
        "options": [
          "Close above",
          "Wick crosses and close below",
          "No crossing"
        ],
        "a": 1
      },
      {
        "q": "When is the order of high and low touches known?",
        "options": [
          "From candle color",
          "From the average",
          "With suitable intrabar data"
        ],
        "a": 2
      }
    ],
    "replay": {
      "question": "You see three overlapping candles and a wick above the range. Has a trend been established?",
      "answer": "No; only overlap and an intrabar crossing have been observed. Do not guess the next result without data.",
      "tag": "Candles and Context"
    }
  },
  {
    "id": 3,
    "title": "Market Structure and Structural Breaks",
    "en": "Market Structure · BOS/CHoCH/MSS",
    "summary": "Separate highs and lows by confirmation time, then distinguish breaks and changes using independent definitions.",
    "source": "Original, independent general education; hypothetical examples and identified historical evidence in the gallery.",
    "focus": "Swing, HH/HL, BOS, CHoCH, MSS",
    "prereq": "Chapters 1–2",
    "diagram": "structure",
    "sub": [
      {
        "title": "Swing Highs and Lows",
        "concept": "Swings are like stair steps in price.",
        "technical": "HH is a higher high, HL higher low, LH lower high and LL lower low compared with the previous swing of the same type.",
        "example": "Highs 105, 108 and lows 100, 103.",
        "mistake": "Comparing a low to a high and labeling incorrectly.",
        "compare": "HH/HL compared with LH/LL",
        "cardQ": "What is an HH?",
        "cardA": "A confirmed high higher than the preceding high.",
        "question": "What is high 108 relative to high 105?",
        "options": [
          "LH",
          "HH",
          "HL"
        ],
        "correct": 1,
        "application": "Label swings only relative to the preceding swing of the same type.",
        "exercise": "Identify HH and HL within the sequence 100, 105, 102, 108."
      },
      {
        "title": "Swing Confirmation and Knowledge Time",
        "concept": "A pivot is known after evidence to its right, not at the central candle itself.",
        "technical": "If the educational definition requires two right-hand candles, known_at is two candles after the center.",
        "example": "A candidate high on candle 5 is confirmed after candle 7 ends.",
        "mistake": "Using a point that was not yet knowable.",
        "compare": "Event time ≠ knowledge time",
        "cardQ": "What is known_at?",
        "cardA": "The first permissible time to use the evidence.",
        "question": "When is the high of candle 5 knowable with two right-hand candles?",
        "options": [
          "Candle 5",
          "Candle 6",
          "End of candle 7"
        ],
        "correct": 2,
        "application": "Record two times beside each pivot in a historical chart.",
        "exercise": "Mark candle 8 as center and a three-candle confirmation on a timeline."
      },
      {
        "title": "BOS, CHoCH and MSS",
        "concept": "A continuation break and an initial change are not the same.",
        "technical": "BOS is continuation of structure under a convention; CHoCH violates the prior order; MSS is a structural shift with displacement evidence under the project definition. Definitions vary across sources.",
        "example": "In a hypothetical HH/HL sequence, closing below the previous HL violates that order.",
        "mistake": "Treating CHoCH as a guaranteed reversal or a definite MSS.",
        "compare": "BOS: continuation; CHoCH: warning; MSS: more restrictive research definition",
        "cardQ": "Does CHoCH guarantee the future trend?",
        "cardA": "No; it provides evidence of structural change under the definition.",
        "question": "What does violation of HL indicate in a hypothetical uptrend?",
        "options": [
          "Possible structural change",
          "Definite upward continuation",
          "Guaranteed profit"
        ],
        "correct": 0,
        "application": "Record the structural label and source validity independently.",
        "exercise": "Mark a continuation and a structural violation in two colors."
      }
    ],
    "pre": [
      {
        "q": "What is HL?",
        "options": [
          "Higher low",
          "Lower high",
          "Higher high"
        ],
        "a": 0
      },
      {
        "q": "When is a pivot with right-hand candles known?",
        "options": [
          "Before formation",
          "After confirmation",
          "Always at the same instant"
        ],
        "a": 1
      },
      {
        "q": "How are BOS and CHoCH related?",
        "options": [
          "Identical",
          "Both guarantee profit",
          "Different definitions and roles"
        ],
        "a": 2
      }
    ],
    "exam": [
      {
        "q": "What does LH mean?",
        "options": [
          "Lower low",
          "Lower high",
          "Higher low"
        ],
        "a": 1
      },
      {
        "q": "When is a pivot with center 8 and three right-hand candles known?",
        "options": [
          "End of 11",
          "8",
          "7"
        ],
        "a": 0
      },
      {
        "q": "Is MSS valid without an operational definition?",
        "options": [
          "Always",
          "In all markets",
          "No; a specified convention is required"
        ],
        "a": 2
      }
    ],
    "replay": {
      "question": "After HH=108 and HL=103, a candle closes at 102. What evidence exists?",
      "answer": "A geometric violation of the prior low under the hypothetical convention; CHoCH is a candidate, not a definitive trend prediction.",
      "tag": "Structure"
    }
  },
  {
    "id": 4,
    "title": "Liquidity, BSL/SSL and Sweeps",
    "en": "Liquidity & Sweep",
    "summary": "Separate hypothetical order concentration zones from actual order data and failed breaks.",
    "source": "Original, independent general education; hypothetical examples and identified historical evidence in the gallery.",
    "focus": "Equal highs, equal lows, BSL/SSL, Sweep",
    "prereq": "Chapter 3",
    "diagram": "sweep",
    "sub": [
      {
        "title": "Potential Liquidity",
        "concept": "Highs and lows may be areas where some orders cluster.",
        "technical": "Potential BSL is above highs (including seller stops and breakout buys); potential SSL is below lows (including buyer stops and breakout sells).",
        "example": "Two nearby highs around 105 on a synthetic chart.",
        "mistake": "Claiming to know all actual stops from an image.",
        "compare": "Hypothetical order zone ≠ order book",
        "cardQ": "Where is BSL typically located?",
        "cardA": "Above highs, as a liquidity hypothesis, not a list of orders.",
        "question": "Where would you mark potential SSL?",
        "options": [
          "Above highs",
          "Below lows",
          "Precisely at every price"
        ],
        "correct": 1,
        "application": "Label these areas as potential.",
        "exercise": "Mark two nearby highs and two nearby lows on a synthetic chart."
      },
      {
        "title": "Sweep and Return",
        "concept": "Price can cross a boundary and return inside it.",
        "technical": "Under a simple educational definition, H>prior high and C≤high, or the inverse for lows; the level must be known before the candle.",
        "example": "Level 105, H=106 and C=104.",
        "mistake": "Using a future high or asserting a proven stop hunt.",
        "compare": "Geometric sweep versus unobserved order cause",
        "cardQ": "What does a sweep prove?",
        "cardA": "A crossing and return under a definition, not the trader's intention.",
        "question": "What evidence does level 105 illustrate?",
        "options": [
          "No touch",
          "Definite acceptance above the level",
          "Crossing and return"
        ],
        "correct": 2,
        "application": "In replay, fix the prior level, then inspect the candle.",
        "exercise": "Write the inverse SSL example with your own numbers."
      },
      {
        "title": "Accepted Break or Trap",
        "concept": "A return and a sustained move are two possible outcomes of a crossing.",
        "technical": "Record closing and subsequent follow-through evidence separately; each is available at its own time.",
        "example": "Two hypothetical paths from 105: one closes at 106 and the other at 104.",
        "mistake": "Choosing the end of the story before data appears.",
        "compare": "Initial evidence versus later confirmation",
        "cardQ": "What is needed to identify follow-through?",
        "cardA": "Subsequent candles that are not yet available at that moment.",
        "question": "Is future continuation known from the latest candle H=106, C=104?",
        "options": [
          "No",
          "Yes, certainly bearish",
          "Yes, certainly bullish"
        ],
        "correct": 0,
        "application": "Keep both counterexample paths in your review.",
        "exercise": "Record the first observation time and the time when follow-through is assessed."
      }
    ],
    "pre": [
      {
        "q": "Potential BSL relative to a high?",
        "options": [
          "Above",
          "Below the low",
          "Unrelated"
        ],
        "a": 0
      },
      {
        "q": "Sweep under the simple definition?",
        "options": [
          "Forced successful exit",
          "Crossing and return",
          "No crossing"
        ],
        "a": 1
      },
      {
        "q": "Are actual stops known from a candle?",
        "options": [
          "From color",
          "Always",
          "No"
        ],
        "a": 2
      }
    ],
    "exam": [
      {
        "q": "H=106 and C=104 with level 105?",
        "options": [
          "Close above",
          "Potential geometric sweep",
          "No crossing"
        ],
        "a": 1
      },
      {
        "q": "When must the sweep reference level be known?",
        "options": [
          "Before the event",
          "After the outcome",
          "It never matters"
        ],
        "a": 0
      },
      {
        "q": "What proves an executed order?",
        "options": [
          "Wick shape",
          "Pattern name",
          "Suitable actual execution data"
        ],
        "a": 2
      }
    ],
    "replay": {
      "question": "A previous high is 105, wick 106 and close 104. What can be recorded?",
      "answer": "A geometric sweep above the level with a return; existence and number of stops remain unknown.",
      "tag": "Sweep"
    }
  },
  {
    "id": 5,
    "title": "Displacement, FVG and Order Block",
    "en": "Imbalance Geometry",
    "summary": "Study three-candle gap geometry and hypothetical areas without asserting institutional orders.",
    "source": "Original, independent general education; hypothetical examples and identified historical evidence in the gallery.",
    "focus": "Displacement, three-candle gap, hypothetical OB",
    "prereq": "Chapters 2–4",
    "diagram": "fvg",
    "sub": [
      {
        "title": "Displacement and Range",
        "concept": "Movement greater than ordinary fluctuations should be assessed relatively.",
        "technical": "For research, define the ratio of range or body to a historical benchmark; do not treat an arbitrary threshold as a fact.",
        "example": "Body of 5 compared with a past average of 2.",
        "mistake": "Attributing every large candle to a bank.",
        "compare": "Magnitude of price movement differs from executed volume.",
        "cardQ": "Why is displacement insufficient?",
        "cardA": "It does not establish cause or persistence by itself.",
        "question": "What is needed to assess relative body size?",
        "options": [
          "Color name",
          "A fixed historical benchmark",
          "Investor identity"
        ],
        "correct": 1,
        "application": "Fix the definition and reference window before observing the result.",
        "exercise": "Calculate the ratio of body 5 to benchmark 2."
      },
      {
        "title": "FVG Geometry",
        "concept": "There may be a price gap between the first and third candles.",
        "technical": "Bullish example: L(i)>H(i−2); bearish is the inverse. It is knowable after the third candle closes.",
        "example": "First H 100 and third L 102: geometric area 100–102.",
        "mistake": "Claiming no transactions occurred in the area based on OHLC.",
        "compare": "Geometric OHLC gap ≠ definite gap in executed trades",
        "cardQ": "When can the three-candle distance be recorded?",
        "cardA": "After the third candle completes.",
        "question": "With first H 100 and third L 102, what is the gap width?",
        "options": [
          "0",
          "100",
          "2"
        ],
        "correct": 2,
        "application": "Record the area with both boundaries and knowledge time.",
        "exercise": "Build a bearish example with first L=105 and third H=103."
      },
      {
        "title": "Order Block as a Hypothetical Zone",
        "concept": "Some conventions designate an earlier price segment to study a later reaction.",
        "technical": "The project definition must specify body/wick boundaries, sequence and invalidation; OHLC does not reveal institutional orders.",
        "example": "An opposite candle before a large hypothetical movement is marked as a candidate zone.",
        "mistake": "Considering every opposite candle a proven OB.",
        "compare": "Observable zone versus interpretation of orders",
        "cardQ": "Does OB establish actual orders from OHLC?",
        "cardA": "No.",
        "question": "What if two OB definitions conflict?",
        "options": [
          "Record both separately",
          "Declare one definite without evidence",
          "Transfer the result to the future"
        ],
        "correct": 0,
        "application": "Keep body and wick definitions separate in research testing.",
        "exercise": "Write your hypothetical zone with a precise invalidation condition."
      }
    ],
    "pre": [
      {
        "q": "How many candles are involved in geometric FVG?",
        "options": [
          "1",
          "3",
          "10"
        ],
        "a": 1
      },
      {
        "q": "What do we compare displacement against?",
        "options": [
          "Historical benchmark",
          "Candle name",
          "Future profit"
        ],
        "a": 0
      },
      {
        "q": "Can a definite institutional OB be established from OHLC?",
        "options": [
          "Always",
          "With one wick",
          "Cannot be established"
        ],
        "a": 2
      }
    ],
    "exam": [
      {
        "q": "First H=100 and third L=99: bullish gap?",
        "options": [
          "Exists",
          "Does not exist",
          "Width 99"
        ],
        "a": 1
      },
      {
        "q": "When is an FVG knowable?",
        "options": [
          "At the third candle's end",
          "Before the first",
          "Midway through the second"
        ],
        "a": 0
      },
      {
        "q": "What does large body size not establish?",
        "options": [
          "Body range",
          "Opening price",
          "Order placer identity"
        ],
        "a": 2
      }
    ],
    "replay": {
      "question": "First H is 100, third L is 102, and the third candle closed. What is known?",
      "answer": "A three-candle gap from 100 to 102 under the educational definition. Cause, executed orders and future reaction are unknown.",
      "tag": "FVG"
    }
  },
  {
    "id": 6,
    "title": "VWAP and Anchored VWAP",
    "en": "VWAP & AVWAP",
    "summary": "Calculate the volume-weighted average price using suitable volume and an anchor known in advance.",
    "source": "Original, independent general education; hypothetical examples and identified historical evidence in the gallery.",
    "focus": "Volume weighting, anchor, deviation",
    "prereq": "Chapters 1–2",
    "diagram": "vwap",
    "sub": [
      {
        "title": "Weighted Average",
        "concept": "Prices with more activity have more weight in the average.",
        "technical": "VWAP = sum of price×volume / sum of volume, with price definition, unit and window specified.",
        "example": "100 with volume 2 and 106 with volume 1: VWAP=102.",
        "mistake": "Using simple average 103 instead of the weighted average.",
        "compare": "VWAP uses volume weights; SMA uses equal weights",
        "cardQ": "What is the formula?",
        "cardA": "Σ(P×V)/ΣV.",
        "question": "VWAP of prices 10 and 20 with volumes 3 and 1?",
        "options": [
          "15",
          "12.5",
          "20"
        ],
        "correct": 1,
        "application": "Specify weights before comparing windows.",
        "exercise": "Calculate VWAP for prices 100, 102, 104 with volumes 2, 1, 3."
      },
      {
        "title": "Anchor and Selection Time",
        "concept": "AVWAP begins from a specified historical point.",
        "technical": "An anchor must have a timestamp and be knowable; choosing after seeing the result introduces bias.",
        "example": "One AVWAP begins at session start, another at a recorded event.",
        "mistake": "Choosing the best point only after seeing the chart.",
        "compare": "Session VWAP starts at the session; AVWAP at a defined point",
        "cardQ": "What distinguishes AVWAP?",
        "cardA": "Accumulation starts at a specified anchor.",
        "question": "Which research anchor choice is more valid?",
        "options": [
          "Best future point",
          "Final profitable point",
          "Predefined event"
        ],
        "correct": 2,
        "application": "Compare two predetermined anchors in replay.",
        "exercise": "Write the time and reason for a synthetic anchor."
      },
      {
        "title": "Deviation and Data Limitations",
        "concept": "Distance from VWAP may provide context for research, not an instruction.",
        "technical": "Distance between price and average or a deviation band is defined using a specified calculation method.",
        "example": "Price 105, VWAP=102; difference 3 units.",
        "mistake": "Calling price above VWAP guaranteed profit.",
        "compare": "Absolute distance ≠ standard deviation",
        "cardQ": "Are quote-only data sufficient for true VWAP?",
        "cardA": "No; actual volume or the proxy type must be stated explicitly.",
        "question": "What does price 105 relative to VWAP 102 show?",
        "options": [
          "Positive distance of 3",
          "Definite future direction",
          "Hidden volume"
        ],
        "correct": 0,
        "application": "Keep the actual volume, tick proxy or UNKNOWN label alongside the chart.",
        "exercise": "Calculate the distance of 101 from VWAP 103."
      }
    ],
    "pre": [
      {
        "q": "What does VWAP use?",
        "options": [
          "Volume weighting",
          "Only time",
          "Only high prices"
        ],
        "a": 0
      },
      {
        "q": "What is AVWAP?",
        "options": [
          "Large candle",
          "Weighted average from an anchor",
          "Cumulative volume"
        ],
        "a": 1
      },
      {
        "q": "What does positive distance from VWAP guarantee?",
        "options": [
          "Profit",
          "Trend",
          "Nothing"
        ],
        "a": 2
      }
    ],
    "exam": [
      {
        "q": "Prices 100×2 and 106×1?",
        "options": [
          "103",
          "102",
          "106"
        ],
        "a": 1
      },
      {
        "q": "How should an anchor be chosen?",
        "options": [
          "By event and knowledge time",
          "After profit",
          "Never record it"
        ],
        "a": 0
      },
      {
        "q": "Are quotes alone enough for actual-trade VWAP?",
        "options": [
          "Yes",
          "Certainly within one minute",
          "No"
        ],
        "a": 2
      }
    ],
    "replay": {
      "question": "Two historical anchors give different averages. Is one automatically more correct?",
      "answer": "No; they address different questions and windows. Record volume type, anchor time and convention.",
      "tag": "VWAP"
    }
  },
  {
    "id": 7,
    "title": "Volume Profile and Volume Price Analysis",
    "en": "Volume Profile · VPA",
    "summary": "Distinguish volume by price from volume by time, and study the relationship between effort and result.",
    "source": "Original, independent general education; hypothetical examples and identified historical evidence in the gallery.",
    "focus": "POC, HVN/LVN, VAH/VAL, VPA",
    "prereq": "Chapter 6",
    "diagram": "profile",
    "sub": [
      {
        "title": "Volume and Price Movement",
        "concept": "High effort and little displacement may raise a research question.",
        "technical": "VPA compares volume and price change with historical context; it does not directly observe causation.",
        "example": "Hypothetical volume 200 and body 1 versus volume 50 and body 4.",
        "mistake": "Proving absorption from just two candles.",
        "compare": "VPA relates time; VAP distributes by price",
        "cardQ": "What does high volume and little change indicate?",
        "cardA": "A candidate for investigation, not proof of absorption.",
        "question": "What evidence is needed for comparison?",
        "options": [
          "Tool name",
          "Volume and range with consistent units",
          "Background color"
        ],
        "correct": 1,
        "application": "Record the volume-to-range ratio descriptively in your journal.",
        "exercise": "Compare two candles with equal volume and different ranges."
      },
      {
        "title": "POC and Profile Nodes",
        "concept": "A profile is like a histogram of volume at each price step.",
        "technical": "POC is the highest-volume bin; HVN and LVN are local areas of higher and lower activity under a fixed definition.",
        "example": "Volumes 10, 40, 20 at prices 100, 101, 102: POC=101.",
        "mistake": "Assuming POC is definitive support.",
        "compare": "POC is global maximum; HVN is a local maximum",
        "cardQ": "How is POC found?",
        "cardA": "The bin with the highest volume, using a defined tie-breaking policy.",
        "question": "Which price is the POC in this example?",
        "options": [
          "100",
          "102",
          "101"
        ],
        "correct": 2,
        "application": "Record bin size and the basis of the volume measurement.",
        "exercise": "Find POC for four prices with volumes 15, 25, 10, 20."
      },
      {
        "title": "Value Area and Sensitivity",
        "concept": "Value area boundaries depend on how volume is accumulated.",
        "technical": "VAH is the upper value area boundary and VAL its lower boundary under a predefined percentage and algorithm; distinguish TPO and VAP.",
        "example": "In a synthetic example with 100 volume units, the method targets 70 units.",
        "mistake": "Assuming value areas match across all software.",
        "compare": "Value Area is a region; POC is the maximum node",
        "cardQ": "What are VAH and VAL?",
        "cardA": "The upper and lower boundaries of the value area.",
        "question": "What might happen when bin width changes?",
        "options": [
          "POC and VA boundaries may change",
          "Nothing changes",
          "New actual volume is created"
        ],
        "correct": 0,
        "application": "Report the result's sensitivity to two bin widths.",
        "exercise": "Compare one histogram with narrow and wide bins."
      }
    ],
    "pre": [
      {
        "q": "What is the primary profile distribution?",
        "options": [
          "Volume by price",
          "Color over time",
          "Market profit"
        ],
        "a": 0
      },
      {
        "q": "What is POC?",
        "options": [
          "Lowest volume",
          "Highest-volume bin",
          "Simple average"
        ],
        "a": 1
      },
      {
        "q": "What is VAH?",
        "options": [
          "Lower value boundary",
          "Total volume",
          "Upper value area boundary"
        ],
        "a": 2
      }
    ],
    "exam": [
      {
        "q": "Bin volumes 5, 25, 10: POC?",
        "options": [
          "First",
          "Second",
          "Third"
        ],
        "a": 1
      },
      {
        "q": "What is an LVN?",
        "options": [
          "Local low-volume node",
          "Definite stop loss",
          "Future price"
        ],
        "a": 0
      },
      {
        "q": "Actual volume without trade data?",
        "options": [
          "Precisely from wick",
          "Precisely from quote count",
          "Unknown"
        ],
        "a": 2
      }
    ],
    "replay": {
      "question": "A hypothetical histogram has three levels with volumes 10, 40 and 20. What follows?",
      "answer": "The second level is the sample's POC; different binning or data may change it.",
      "tag": "Profile"
    }
  },
  {
    "id": 8,
    "title": "Order Flow, Delta and Footprint",
    "en": "Executed Order Flow",
    "summary": "Distinguish executed order flow from quote prices and inconclusive indicators.",
    "source": "Original, independent general education; hypothetical examples and identified historical evidence in the gallery.",
    "focus": "Bid/Ask execution, Delta, CVD, absorption",
    "prereq": "Chapter 7",
    "diagram": "flow",
    "sub": [
      {
        "title": "Executed Trades and Quotes",
        "concept": "Quoting a price is different from executing a trade.",
        "technical": "Footprint requires executed volume by price and aggressor side with reliable classification.",
        "example": "40 units at bid and 75 at ask in a synthetic example.",
        "mistake": "Inferring actual volume from quote changes.",
        "compare": "Quote is a price offer; trade is an execution",
        "cardQ": "Is a price tick trade volume?",
        "cardA": "No, unless it is clearly specified, reliable execution data.",
        "question": "What does actual Footprint require?",
        "options": [
          "Colored candle",
          "Executions and prices with side classification",
          "Only quote count"
        ],
        "correct": 1,
        "application": "Specify whether your source contains trades or quotes.",
        "exercise": "Classify three hypothetical trade records and two quotes separately."
      },
      {
        "title": "Delta and CVD",
        "concept": "Delta is the difference between side volumes; CVD sums delta.",
        "technical": "Delta=Ask-executed−Bid-executed; CVD is a time-based sum from a specified starting point.",
        "example": "75−40=35; if next delta is −10, CVD=25.",
        "mistake": "Equating positive delta with certain price appreciation.",
        "compare": "Delta is one interval; CVD accumulates intervals",
        "cardQ": "What does delta 35 mean?",
        "cardA": "Under the example convention, ask-side volume is 35 higher.",
        "question": "Ask=90 and Bid=110, what is delta?",
        "options": [
          "20",
          "200",
          "−20"
        ],
        "correct": 2,
        "application": "Record side convention, period and reset point.",
        "exercise": "Calculate CVD for +20, −5, −10, +4."
      },
      {
        "title": "Absorption and Divergence",
        "concept": "Sometimes intense execution on one side accompanies little price movement.",
        "technical": "This is merely an absorption hypothesis; execution data, temporal sequence, liquidity and measurement quality are essential.",
        "example": "Delta +50 with price unchanged in a synthetic example.",
        "mistake": "Proving absorption from OHLC images or proxy volume.",
        "compare": "Observed divergence ≠ knowledge of hidden orders",
        "cardQ": "Is CVD divergence alone a strategy?",
        "cardA": "No; supporting evidence and definition are needed.",
        "question": "If we only have quotes, actual absorption is?",
        "options": [
          "NOT_EVALUABLE",
          "Definitely positive",
          "Definitely negative"
        ],
        "correct": 0,
        "application": "Retain the UNKNOWN label whenever data are lacking.",
        "exercise": "List three pieces of evidence required for an absorption claim."
      }
    ],
    "pre": [
      {
        "q": "What is delta?",
        "options": [
          "Difference between side volumes",
          "Average price",
          "Candle high"
        ],
        "a": 0
      },
      {
        "q": "What is CVD?",
        "options": [
          "Volume at one price",
          "Sum of deltas",
          "VWAP"
        ],
        "a": 1
      },
      {
        "q": "What do quotes without executions provide?",
        "options": [
          "Definitive Footprint",
          "Definitive absorption",
          "Quote information"
        ],
        "a": 2
      }
    ],
    "exam": [
      {
        "q": "Ask=75, Bid=40, delta?",
        "options": [
          "115",
          "35",
          "−35"
        ],
        "a": 1
      },
      {
        "q": "CVD from +10, −4 and +2?",
        "options": [
          "8",
          "16",
          "−8"
        ],
        "a": 0
      },
      {
        "q": "What does high delta and unchanged price imply?",
        "options": [
          "Definite buy",
          "Institutional identity",
          "Evidence to investigate absorption hypothesis"
        ],
        "a": 2
      }
    ],
    "replay": {
      "question": "Delta is strongly positive but price is unchanged. Is absorption definitively known?",
      "answer": "No. A potential discrepancy may be recorded; interpretation as absorption requires additional data and definition.",
      "tag": "Order Flow"
    }
  },
  {
    "id": 9,
    "title": "Opening Range and Session Behavior",
    "en": "Session & Opening Range",
    "summary": "Study the session's initial range using a fixed time definition and historical testing.",
    "source": "Original, independent general education; hypothetical examples and identified historical evidence in the gallery.",
    "focus": "ORB, session definition, breakout and return",
    "prereq": "Chapters 3–4",
    "diagram": "orb",
    "sub": [
      {
        "title": "Defining the Opening Range",
        "concept": "The first few minutes of a session form a range for study.",
        "technical": "The final high and low are unknown until a 5/15/30/60-minute window is complete; specify the calendar and timezone.",
        "example": "Five hypothetical candles with maximum 104 and minimum 98.",
        "mistake": "Using the final high before five minutes have elapsed.",
        "compare": "Arbitrary ORB ≠ IB under its independent traditional definition",
        "cardQ": "When is a five-minute range known?",
        "cardA": "After the five minutes of data are complete.",
        "question": "In minute three of a five-minute interval, what do we have?",
        "options": [
          "Final range",
          "Provisional range",
          "Tomorrow's range"
        ],
        "correct": 1,
        "application": "Record the start and end times and timezone alongside the range.",
        "exercise": "Calculate the range from five hypothetical H/L values."
      },
      {
        "title": "Crossing, Retest and Failed Breakout",
        "concept": "Crossing a boundary may have follow-through or return to the range.",
        "technical": "Record close, retest and return definitions separately in chronological order.",
        "example": "Boundary 104, close 105, then close 103.",
        "mistake": "Calling a retest before it occurs.",
        "compare": "Initial break ≠ confirmed return",
        "cardQ": "When is a retest recorded?",
        "cardA": "After observing a retest under the convention.",
        "question": "What happened in the example with close 105, then 103?",
        "options": [
          "Level was not touched",
          "Trend was established",
          "Exit followed by return inside"
        ],
        "correct": 2,
        "application": "In replay, hide subsequent data, then reveal it.",
        "exercise": "Draw two paths showing an exit and a return."
      },
      {
        "title": "Different Windows and Markets",
        "concept": "A five-minute range and a thirty-minute range do not answer the same question.",
        "technical": "Each ORB length and session time is an independent test, not a way to choose after seeing results.",
        "example": "On a synthetic day, five-minute H is 104 and thirty-minute H is 108.",
        "mistake": "Mixing XAUUSD and Mazaneh trading hours without synchronizing.",
        "compare": "Defined session ≠ universally identical calendar day",
        "cardQ": "Do all markets have similar openings?",
        "cardA": "No, their hours and data differ.",
        "question": "Which comparison is appropriate?",
        "options": [
          "Compare two preregistered definitions",
          "Choose the winning length after results",
          "Assume markets are identical"
        ],
        "correct": 0,
        "application": "Record timezone, holidays and source separately for each market.",
        "exercise": "Define five- and fifteen-minute study windows before seeing results."
      }
    ],
    "pre": [
      {
        "q": "What does ORB depend on?",
        "options": [
          "Start time and interval length",
          "Only color",
          "Only volume"
        ],
        "a": 0
      },
      {
        "q": "When is a retest known?",
        "options": [
          "Before the level",
          "After observing it",
          "It always occurs"
        ],
        "a": 1
      },
      {
        "q": "A five-minute range at minute one is?",
        "options": [
          "Complete",
          "Predictable",
          "Provisional"
        ],
        "a": 2
      }
    ],
    "exam": [
      {
        "q": "Maximum 104, minimum 98: range?",
        "options": [
          "104",
          "6",
          "202"
        ],
        "a": 1
      },
      {
        "q": "What does an exit and return inside indicate?",
        "options": [
          "Failed breakout under the definition",
          "Guaranteed trend",
          "No crossing"
        ],
        "a": 0
      },
      {
        "q": "What is required to compare hours of two markets?",
        "options": [
          "Same name",
          "Same color",
          "Independent session and time"
        ],
        "a": 2
      }
    ],
    "replay": {
      "question": "The first five minutes span 98–104; a subsequent candle closes at 105 and then another at 103. Describe it.",
      "answer": "An exit by closing outside followed by return inside the range: a synthetic failed breakout example under the convention.",
      "tag": "ORB"
    }
  },
  {
    "id": 10,
    "title": "Research Methods and Hypothesis Testing",
    "en": "Research Design & Hypotheses",
    "summary": "Separate definitions, data, hypotheses and independent tests.",
    "source": "Original, independent general education; hypothetical examples and identified historical evidence in the gallery.",
    "focus": "Hypothesis, observation time, recording unknowns, independent testing",
    "prereq": "Chapters 1–9",
    "diagram": "families",
    "sub": [
      {
        "title": "Testable Definitions",
        "concept": "A good hypothesis can be examined.",
        "technical": "Evidence, definition, data and knowledge time must be specified.",
        "example": "For crossing a known level, distinguish Close from Wick.",
        "mistake": "Turning a pattern name into a claim of definite results.",
        "compare": "Definition ≠ evidence ≠ result",
        "cardQ": "What does a good hypothesis have?",
        "cardA": "Clear observation and invalidation criteria.",
        "question": "Which is a testable definition?",
        "options": [
          "Closed candle crossing a known level",
          "Better market feeling",
          "Guaranteed profit"
        ],
        "correct": 0,
        "application": "Write a definition before viewing subsequent data.",
        "exercise": "Specify evidence and invalidation for a hypothetical hypothesis."
      },
      {
        "title": "Sequence of Evidence",
        "concept": "Evidence becomes available at different times.",
        "technical": "Use only data that was available at the time of the research decision.",
        "example": "A pivot is known after the right-hand candles close.",
        "mistake": "Using the future to narrate the past.",
        "compare": "Event time ≠ knowledge time",
        "cardQ": "How do you avoid look-ahead?",
        "cardA": "I record each condition only after its knowledge time.",
        "question": "Which is permissible?",
        "options": [
          "Evidence learned later used in the past",
          "Closed and available data at observation time",
          "Guessing missing values"
        ],
        "correct": 1,
        "application": "Arrange three events on a timeline.",
        "exercise": "Record knowledge time and event time separately."
      },
      {
        "title": "Unknowns and Reproducibility",
        "concept": "When data are insufficient, the answer is unknown.",
        "technical": "Record data origin, date, version, assumptions and errors.",
        "example": "Without actual executed volume, delta cannot be calculated.",
        "mistake": "Filling missing data with guesses.",
        "compare": "Claim ≠ independent evidence",
        "cardQ": "What if the source is incomplete?",
        "cardA": "Explicitly record the unknown.",
        "question": "Which behavior is appropriate?",
        "options": [
          "Retaining the limitation",
          "Inventing evidence",
          "Guaranteeing the result"
        ],
        "correct": 0,
        "application": "Before stating a result, list the evidence that is missing.",
        "exercise": "Record source, data, condition and unknown on one card."
      }
    ],
    "pre": [
      {
        "q": "What must a hypothesis be?",
        "options": [
          "Testable",
          "Guaranteed profitable",
          "Just a name"
        ],
        "a": 0
      },
      {
        "q": "When is a pivot knowable?",
        "options": [
          "Before the event",
          "After confirmation",
          "Always simultaneously"
        ],
        "a": 1
      },
      {
        "q": "Missing data?",
        "options": [
          "Fabricate a number",
          "Assume it is known",
          "Record an unknown"
        ],
        "a": 2
      }
    ],
    "exam": [
      {
        "q": "Future evidence?",
        "options": [
          "Usable in the past",
          "Usable after it becomes known",
          "Always known"
        ],
        "a": 1
      },
      {
        "q": "Definition and independent outcome?",
        "options": [
          "They differ",
          "Always equal",
          "No difference"
        ],
        "a": 0
      },
      {
        "q": "What does data provenance not guarantee?",
        "options": [
          "Existence of a source",
          "Recording date",
          "Profitability"
        ],
        "a": 2
      }
    ],
    "replay": {
      "question": "A historical level is visible, but actual execution data are unavailable. What can be recorded?",
      "answer": "Record the observed level and data limitation; do not assume the outcome.",
      "tag": "General Research"
    }
  },
  {
    "id": 11,
    "title": "Risk and the Mathematics of Research",
    "en": "Risk · Quantitative Evaluation",
    "summary": "Read hypothetical results using R, costs, drawdown and independent testing.",
    "source": "Original, independent general education; hypothetical examples and identified historical evidence in the gallery.",
    "focus": "R, expectancy, costs, drawdown, OOS",
    "prereq": "Chapter 10",
    "diagram": "risk",
    "sub": [
      {
        "title": "R and Expectancy",
        "concept": "R is a standardized unit for educational comparisons of hypothetical gains and losses.",
        "technical": "Expectancy = p×average win −(1−p)×average absolute loss, before costs.",
        "example": "40%×2R−60%×1R=0.2R.",
        "mistake": "Interpreting one sample as money management advice.",
        "compare": "Win rate ≠ expectancy",
        "cardQ": "What if win rate is below 50%?",
        "cardA": "It can be positive or negative depending on the outcome ratio and costs.",
        "question": "30% wins of 2R and 70% losses of 1R: expectancy?",
        "options": [
          "0.6R",
          "−0.1R",
          "0.7R"
        ],
        "correct": 1,
        "application": "Compare hypothetical sample numbers only, without real position sizes or accounts.",
        "exercise": "Calculate expectancy of 50% wins of 1.5R and 50% losses of 1R."
      },
      {
        "title": "Costs, Drawdown and Dispersion",
        "concept": "The cumulative outcome and worst drawdown are not the same.",
        "technical": "Drawdown is the decline from a peak to the next trough; MFE/MAE are the maximum favorable/adverse moves within a defined interval.",
        "example": "Sequence +2, −1, −1, +1R: peak 2 and later drawdown 2R.",
        "mistake": "Ignoring spread, slippage and costs.",
        "compare": "Gross result ≠ net result",
        "cardQ": "What is the decline from peak 8 to trough 5?",
        "cardA": "3 units.",
        "question": "If costs per sample are 0.2R and gross expectancy is 0.1R?",
        "options": [
          "0.3R",
          "0.1R",
          "−0.1R net"
        ],
        "correct": 2,
        "application": "Record costs in a historical sample before comparison.",
        "exercise": "Plot cumulative +1, +2, −2, −1 and identify drawdown."
      },
      {
        "title": "Walk-Forward and Unseen Data",
        "concept": "Testing on training data does not establish generalization.",
        "technical": "Freeze parameters in development, then evaluate on chronological OOS; look-ahead and repeated selection cause bias.",
        "example": "Hypothetical month one for development and month two as untouched test.",
        "mistake": "Changing parameters after seeing OOS results and reporting it as independent.",
        "compare": "Development ≠ untouched evaluation",
        "cardQ": "Why does chronological separation matter?",
        "cardA": "To assess generalization without future information.",
        "question": "Which test is more valid?",
        "options": [
          "Fixed parameters and untouched subsequent time",
          "Retuning using test results",
          "Removing unfavorable samples"
        ],
        "correct": 0,
        "application": "Keep versions and decision dates to support reproducibility.",
        "exercise": "Design a three-month calendar for development, validation and final testing."
      }
    ],
    "pre": [
      {
        "q": "Win rate compared with expectancy?",
        "options": [
          "Different",
          "Always equal",
          "Meaningless"
        ],
        "a": 0
      },
      {
        "q": "What is drawdown?",
        "options": [
          "Trading volume",
          "Decline from a peak",
          "Opening price"
        ],
        "a": 1
      },
      {
        "q": "What does untouched test data mean?",
        "options": [
          "Profitable preview",
          "Same as training",
          "Data not used in tuning"
        ],
        "a": 2
      }
    ],
    "exam": [
      {
        "q": "40%×2R−60%×1R?",
        "options": [
          "0.8R",
          "0.2R",
          "−0.6R"
        ],
        "a": 1
      },
      {
        "q": "Peak 10 and subsequent trough 7: drawdown?",
        "options": [
          "3",
          "7",
          "17"
        ],
        "a": 0
      },
      {
        "q": "Changing parameters after seeing holdout?",
        "options": [
          "Better independent validity",
          "No effect",
          "Bias and loss of independence"
        ],
        "a": 2
      }
    ],
    "replay": {
      "question": "Hypothetical gross result is +0.2R and costs are 0.3R. What happens?",
      "answer": "Net expectancy is −0.1R in this example; the result is sensitive to costs. This is an educational calculation, not a prediction.",
      "tag": "Research Risk"
    }
  },
  {
    "id": 12,
    "title": "Comprehensive Review and Learning Journal",
    "en": "Integrated Review & Journal",
    "summary": "Connect the entire course through blind replay, an evidence journal and version review.",
    "source": "Original, independent general education; hypothetical examples and identified historical evidence in the gallery.",
    "focus": "Journal, evidence, multiple markets, review and discipline",
    "prereq": "Chapters 1–11",
    "diagram": "review",
    "sub": [
      {
        "title": "Observation Discipline and Journaling",
        "concept": "Recording reasons before seeing the outcome reduces selective recall.",
        "technical": "Observed is direct data; Inferred is interpretation; Unknown is unmeasurable. Record observation time and known_at.",
        "example": "A boundary was touched by a hypothetical candle, the cause is unknown, and reversal is only a hypothesis.",
        "mistake": "Rewriting reasons after seeing the outcome.",
        "compare": "Evidence ≠ interpretation ≠ unknown",
        "cardQ": "What does a good journal contain?",
        "cardA": "Time, definition, evidence, interpretation and unknown.",
        "question": "Which statement is an observation?",
        "options": [
          "Price was deliberately swept",
          "The high crossed boundary 105",
          "It certainly reversed later"
        ],
        "correct": 1,
        "application": "After each scenario, list process errors without changing old records.",
        "exercise": "Write a card with three columns: observation, inference and unknown."
      },
      {
        "title": "XAUUSD and Mazaneh: Separate Instruments",
        "concept": "Charts for different instruments must preserve their own times and units.",
        "technical": "XAUUSD and Iranian Mazaneh gold quotations are different markets with independent units, timestamps, sessions and trade data; synchronization must be tested.",
        "example": "In a synthetic example, XAU is marked at 10:00 and Mazaneh at 10:01.",
        "mistake": "Assuming definite synchronization or directly transferring numerical levels.",
        "compare": "Correlation ≠ identical units, causation or precedence",
        "cardQ": "Is a quote change an actual trade?",
        "cardA": "No; even synchronized charts do not establish that.",
        "question": "What is required before comparing two charts?",
        "options": [
          "Forced common axis",
          "Direct price transfer",
          "Independent units, times and sources"
        ],
        "correct": 2,
        "application": "Use separate axes and a specified time marker.",
        "exercise": "Design a table for two instruments including timezone and data type."
      },
      {
        "title": "Active Review and Version Control",
        "concept": "Explain in your own words to expose gaps in understanding.",
        "technical": "PQ4R: Preview, Question, Read, Reflect, Recite, Review; SQ3R: Survey, Question, Read, Recite, Review; Feynman: simple explanation and correcting gaps.",
        "example": "Without reading the text, explain BSL and Sweep in two sentences, then correct them.",
        "mistake": "Scoring by memorizing names without application or evidence.",
        "compare": "Memorizing a term ≠ explaining and evaluating it",
        "cardQ": "What measures progress?",
        "cardA": "An accurate, testable explanation, not hypothetical profit.",
        "question": "What should a new version preserve?",
        "options": [
          "History, reasons for changes and tests",
          "Only the best sample",
          "Only the strategy name"
        ],
        "correct": 0,
        "application": "Record cards with spaced review and the source version.",
        "exercise": "Explain a difficult concept to a beginner in 60 seconds."
      }
    ],
    "pre": [
      {
        "q": "What is Observed?",
        "options": [
          "Direct evidence",
          "Definitive interpretation",
          "Future outcome"
        ],
        "a": 0
      },
      {
        "q": "XAUUSD and Mazaneh?",
        "options": [
          "Equal units",
          "Two instruments with independent conventions",
          "Always identical data"
        ],
        "a": 1
      },
      {
        "q": "What does the Feynman technique require?",
        "options": [
          "More names",
          "Text memorization",
          "Simple explanation in your own words"
        ],
        "a": 2
      }
    ],
    "exam": [
      {
        "q": "An intention claim inferred from a price wick?",
        "options": [
          "Direct observation",
          "Unproven inference",
          "Execution data"
        ],
        "a": 1
      },
      {
        "q": "To compare instruments?",
        "options": [
          "Separate times and units",
          "Force a common numerical axis",
          "Remove data differences"
        ],
        "a": 0
      },
      {
        "q": "What should the final assignment be scored on?",
        "options": [
          "Hypothetical money",
          "Number of terms",
          "Quality of evidence, explanation and process"
        ],
        "a": 2
      }
    ],
    "replay": {
      "question": "Final scenario: hypothetical charts for two instruments, a sweep of one level, differing VWAP and missing flow data. What do you record?",
      "answer": "Separate prices and times, Sweep and VWAP definitions with their data bases, tentative interpretations and unknown Flow; do not treat any outcome as definite before revealing subsequent data.",
      "tag": "Comprehensive Review"
    }
  }
];
