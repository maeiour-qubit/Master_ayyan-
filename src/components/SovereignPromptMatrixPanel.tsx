import React, { useState } from 'react';
import { Copy, Terminal, Zap, BookOpen, Globe, Link, Briefcase, BarChart, Settings, Award } from 'lucide-react';

const PROMPT_CLUSTERS = [
  {
    title: "1–10: Literary Vowel Capital (Row 0 – Tokenizing Text as Yield)",
    icon: BookOpen,
    color: "text-rose-400",
    bg: "bg-rose-400/10",
    prompts: [
      { id: 1, name: "MINT_RATE_AEIOU", text: "Write a smart contract function that calculates the minting rate of AEIOU tokens as baseMint * vowelDensity, where vowelDensity is the ratio of vowels to total characters in an ingested literary work. Output the contract code." },
      { id: 2, name: "VOWEL_RESONANCE_CONST", text: "Implement a Python script that processes any text file (e.g., a novel) and computes its resonance constant as charCount / totalVowels. Then map this constant to a liquidity weight for a DeFi pool." },
      { id: 3, name: "LIT_YIELD_MULTIPLIER", text: "Design a tokenomics model where the yield multiplier for staked literary tokens follows log(corpusSize) * resonance. Write a prompt that generates a Solidity function to update the multiplier whenever a new book is indexed." },
      { id: 4, name: "TEXT_SCARCITY_WEIGHT", text: "Create a BigQuery SQL query that scans a library’s catalog, calculates an entropy score per book (based on rarity of vowel patterns), and assigns a scarcity weight. Then write a Python script that uses this weight to adjust lending interest rates." },
      { id: 5, name: "SEMANTIC_INDEX_BOND", text: "Write a prompt to build a semantic vector database (using FAISS or Pinecone) that stores embeddings of literary works. Then define a bond pricing formula: vectorDistance * baseBond. Generate the API endpoint that returns the current bond value." },
      { id: 6, name: "LEXICAL_VELOCITY_COEFF", text: "Implement a real‑time monitor that counts words per block (e.g., from a stream of incoming text submissions) and computes wordsPerBlock * alpha. Write a Node.js service that emits a WebSocket event when velocity exceeds a threshold." },
      { id: 7, name: "PHONETIC_STAKE_RATIO", text: "Design a staking mechanism where users stake AEIOU tokens based on the phonetic density of the texts they contribute. Write a Solidity contract that tracks stakedAEIOU / dictionarySize and emits a “stake_update” event." },
      { id: 8, name: "ORTHOGRAPHY_BURN_FACTOR", text: "Create an AI agent (using Gemini) that detects typos and orthographic errors in submitted texts. For each typo, calculate a burn amount as typoCount * baseBurnRate. Write the burn execution logic on a sidechain." },
      { id: 9, name: "LITERARY_DAO_QUORUM", text: "Write a governance proposal that automatically sets the quorum for literary DAO votes to minVowelHolders * 0.05. Generate the Aragon or Snapshot configuration JSON." },
      { id: 10, name: "POETIC_RESERVE_CAP", text: "Implement a reserve cap function: totalMinted * 0.10. Write a script that monitors the total minted tokens and, when the cap is reached, locks further minting and redirects excess yield to a community treasury." }
    ]
  },
  {
    title: "11–20: Live Library Linkage (Row 1 – Physical/Digital Metadata Anchors)",
    icon: Link,
    color: "text-amber-400",
    bg: "bg-amber-400/10",
    prompts: [
      { id: 11, name: "ISBN_METADATA_CID", text: "Write a Python function that fetches book metadata from OpenLibrary API, converts it to JSON, stores it on IPFS, and returns the CID as a bytes32. Then map that CID to an on‑chain parameter." },
      { id: 12, name: "DIGITAL_CHECKOUT_FREQ", text: "Create a service that polls OverDrive API for borrows per epoch, multiplies by a micro‑fee, and writes the result to a smart contract’s checkout_frequency variable. Provide the code." },
      { id: 13, name: "PHYSICAL_ARCHIVE_TEMP", text: "Simulate IoT temperature sensors in a library archive. Write a Python script that reads a sensor API (mock or real), applies sensorCelsius * calibrationOffset, and triggers a climate alert if temperature exceeds safe bounds." },
      { id: 14, name: "CATALOG_EXPANSION_RATE", text: "Build a data pipeline that listens for new title additions from the Library of Congress API, computes newTitles * baseReward, and mints rewards to the cataloging DAO. Use Apache Beam or Cloud Dataflow." },
      { id: 15, name: "CITATIONAL_GRAPH_DEPTH", text: "Write a query against Crossref API to build a citation graph for a given work. Implement nodeEdges * graphMultiplier to compute a “depth score” that influences the work’s liquidity weight." },
      { id: 16, name: "OPEN_ACCESS_SUBSIDY", text: "Design a subsidy mechanism where open‑access works receive allocatedUSDC / frictionIndex. Write a smart contract function that distributes subsidies weekly, using the system’s current friction score from MAEIOUR’s Core Codex." },
      { id: 17, name: "REST_JUSTICE_ROOMS", text: "Create a prototype of a “restorative justice room” – a moderated online forum. Write a script that tracks active forums and allocates funds as activeForums * allocations. Provide a simple front‑end widget." },
      { id: 18, name: "KNOWLEDGE_DECAY_FLOOR", text: "Implement a decay function: unaccessed titles over a 180‑day window incur a penalty unaccessedTitles * penaltyWeight. The penalty is burned. Write a SQL query to identify stale titles." },
      { id: 19, name: "GUILD_PEER_STAKE_PCT", text: "Write a smart contract that allows peer reviewers to stake tokens on their review quality. Compute stakeWeight * validationScore and distribute rewards. Include a slashing condition for poor‑quality reviews." },
      { id: 20, name: "LIFELONG_LEARN_ENTRIES", text: "Design a user profile system where each new learner profile gets an onboarding grant: activeProfiles * onboardingGrant. Write the backend API that mints the grant when a user completes a “first lesson” quiz." }
    ]
  },
  {
    title: "21–30: Physical Market Feed (Row 2 – Real‑World Asset Tracking)",
    icon: Briefcase,
    color: "text-emerald-400",
    bg: "bg-emerald-400/10",
    prompts: [
      { id: 21, name: "RWA_EQUITY_ORACLE", text: "Write a Chainlink external adapter that fetches stock prices from Polygon.io, applies an exchange multiplier, and returns the value on‑chain. Provide the adapter code and a sample job spec." },
      { id: 22, name: "LOGISTICS_ROUTE_EFF", text: "Use a freight API (e.g., DHL or HERE) to get transit minutes between warehouses. Compute efficiency as transitMinutes / standardTarget and store the result in a smart contract to adjust insurance premiums." },
      { id: 23, name: "CLAY_PAVEMENT_ALBEDO", text: "Write a script that reads IoT sensor data for pavement reflectance (luxReflectance / luxAbsorbance). If albedo drops below 0.3, trigger a city maintenance request via API." },
      { id: 24, name: "LOCAL_MATERIAL_BUILD_PCT", text: "Query municipal permit APIs to extract tonnage of locally sourced materials. Compute percentage and update a supply chain dashboard. Provide the Python code." },
      { id: 25, name: "VERTICAL_FARMS_YIELD_KG", text: "Connect to an agritech sensor API (mock or real). Calculate harvestKg * currentMarketValue and write the daily yield to a blockchain for automated farmer payouts." },
      { id: 26, name: "MICROGRID_COMM_NODES", text: "Write a smart contract that tracks active microgrid nodes. Each node’s activeNodes * averageKwOutput determines its share of a green energy subsidy. Provide the contract and an off‑chain monitor." },
      { id: 27, name: "BICYCLE_LANE_DENS", text: "Use OpenStreetMap Overpass API to query bicycle lane kilometers within a city. Compute density as kmsMapped / squareKilometers and write a governance proposal for allocating infrastructure funds." },
      { id: 28, name: "ETHICAL_SOURCE_COMP_PCT", text: "Create an audit registry where suppliers submit audit reports. Compute compliance as auditedFacilities / totalFacilities. If below 0.8, automatically deduct token rewards from the supply chain contract." },
      { id: 29, name: "COMMUNAL_SOUP_MEALS", text: "Build a simple donation tracker: meals distributed * cost per meal = value. Write a smart contract that accepts donations and distributes funds to meal providers, with a public dashboard." },
      { id: 30, name: "REAL_ESTATE_COLLATERAL", text: "Integrate with Zillow API or a similar property valuation source. Compute appraisedValueUSD * safetyMargin and allow real estate to be used as collateral for AEIOU loans. Provide the Solidity collateral manager." }
    ]
  },
  {
    title: "31–40: Digital Equity Oracle (Row 3 – On‑Chain & DeFi Analytics)",
    icon: BarChart,
    color: "text-blue-400",
    bg: "bg-blue-400/10",
    prompts: [
      { id: 31, name: "DEFI_TVL_USD_FLOOR", text: "Write a Python script that fetches TVL from DefiLlama, checks if currentTVLUsd >= floorUsdThreshold, and if not, sends an alert to the DAO to inject liquidity." },
      { id: 32, name: "DEFI_AVERAGE_POOL_APY", text: "Create an oracle that calculates the blended APY of the top 5 AEIOU‑USDC pools on Aerodrome. Apply a safetyDiscount (0.90) and publish the result on‑chain for yield farming decisions." },
      { id: 33, name: "STABILITY_PEG_MARGIN", text: "Implement a function that monitors the autopoietic USD value of the AEIOU token. Compute abs(1.00 - autopoieticUsdValue). If margin > 0.05, trigger a re‑peg mechanism via a smart contract." },
      { id: 34, name: "BASE_WETH_LP_RATIO", text: "Write a script that reads the reserves of the AEIOU‑WETH Uniswap pool. Compute wethReserve / aeiouReserve. If ratio deviates from target 1.0 by more than 10%, submit a rebalancing transaction." },
      { id: 35, name: "POL_POOL_STAKING_APY", text: "Query PolygonScan or a validator API to get current staking APY. Write a smart contract function that sets validatorRewards / totalDelegated as the base APY for a liquid staking derivative." },
      { id: 36, name: "GAS_ORACLE_UPDATE_SEC", text: "Build a gas price oracle that averages the last 10 blocks’ base fees, adds a buffer, and updates a contract variable every 30 seconds. Provide the Chainlink automation code." },
      { id: 37, name: "COMP_REINVEST_FEE_ETH", text: "Write a compounder contract that automatically harvests yield and reinvests. Calculate estimatedGasEth * gasSponsorMultiplier and deduct that amount from the compounder’s treasury." },
      { id: 38, name: "TRUST_VAULT_COLLATERAL", text: "Design a vault where users lock AEIOU tokens to mint a stablecoin. Keep a collateral ratio: lockedAssetsValueUsd / debtValueUsd. If ratio < 1.2, liquidate the vault. Provide the solidity code." },
      { id: 39, name: "INCENTIVE_FADE_EPOCHS", text: "Simulate a decaying reward schedule: initialRewards * exp(-decay * currentEpoch). Write a Merkle distributor that updates rewards per epoch based on this formula." },
      { id: 40, name: "CROSS_CHAIN_DELAY_SEC", text: "Implement a bridge delay contract that holds cross‑chain messages for bridgeCongestionFactor * baseDelaySeconds. Use LayerZero or Axelar as the transport layer." }
    ]
  },
  {
    title: "41–60: Conglomerate Amalgamation & Systemic Integration (Rows 4–6)",
    icon: Globe,
    color: "text-indigo-400",
    bg: "bg-indigo-400/10",
    prompts: [
      { id: 41, name: "Conglomerate Data Mesh", text: "Design a data mesh where each subsidiary (literature, logistics, DeFi, etc.) publishes its metrics as a domain‑oriented API. Write a schema for the “MAEIOUR Index” that aggregates these feeds." },
      { id: 42, name: "Vowel‑Driven Asset Allocation", text: "Write an AI prompt that, given the current vowel density of newly indexed literature, recommends a rebalancing of the portfolio between RWA stocks and DeFi liquidity pools." },
      { id: 43, name: "Real‑Time Tax Compliance", text: "Create a module that calculates tax for each cross‑subsidiary transaction using taxComplianceRate from the matrix. Output a CSV ready for filing with tax authorities." },
      { id: 44, name: "Immutable Audit Trail", text: "Build a script that listens to telemetrySocketEvent streams and writes every vector update to a public blockchain (e.g., Polygon) as a JSON blob. Provide the contract event definition." },
      { id: 45, name: "Liquidity Sink Router", text: "Write a smart contract that routes yield to the specified liquidity sink addresses (0x255e...) using the weight coefficient. Include a function to change the sink via DAO vote." },
      { id: 46, name: "Cross‑Domain Volatility Hedging", text: "Develop a hedging strategy that uses options on the volatility floor values (e.g., DEFI_TVL_USD_FLOOR) to protect the treasury. Write a Python backtester." },
      { id: 47, name: "PromptInstructionHash Registry", text: "Create an on‑chain registry that maps each promptInstructionHash (e.g., v4_core_mint) to an IPFS CID containing the actual prompt or instruction. This allows governance to update prompts." },
      { id: 48, name: "VectorId Lifecycle Manager", text: "Write a script that monitors each vectorId's volatilityFloor and if exceeded, pauses that vector’s contribution to the amalgamation formula until a human operator reviews." },
      { id: 49, name: "Matrix State Synchronizer", text: "Build a service that syncs the full 10x10 execution matrix from off‑chain config (YAML) to on‑chain storage, verifying each onChainFormula by executing a test transaction." },
      { id: 50, name: "Emergency Circuit Breaker", text: "Implement a global kill switch that, when triggered, sets all weightCoefficient to zero and locks all liquidity sinks. Provide the admin panel UI (React snippet)." },
      { id: 51, name: "Literary Yield Farming", text: "Create a yield farm where users deposit AEIOU tokens and receive a share of the LIT_YIELD_MULTIPLIER generated by new book inscriptions. Write the staking contract." },
      { id: 52, name: "Library Expansion Incentives", text: "Write a smart contract that rewards librarians (or users) who add new titles to the catalog: CATALOG_EXPANSION_RATE tokens minted per title. Include a duplicate detection check." },
      { id: 53, name: "Citation Index Futures", text: "Design a futures market where traders can bet on the future CITATIONAL_GRAPH_DEPTH of a newly published paper. Use a quadratic funding mechanism." },
      { id: 54, name: "Decentralized Peer Review Oracle", text: "Build a reputation system using GUILD_PEER_STAKE_PCT. Peer reviewers must stake tokens; their review weight influences the book’s liquidity allocation." },
      { id: 55, name: "Physical Archive Climate Bonds", text: "Issue a bond whose coupon is tied to PHYSICAL_ARCHIVE_TEMP. If temperature stays below 20°C, yield increases; if above, yield decreases. Write the bond token contract." },
      { id: 56, name: "Microgrid Energy Auction", text: "Create an auction where microgrid nodes bid their surplus energy. The winner is determined by MICROGRID_COMM_NODES and price. Use a Dutch auction contract." },
      { id: 57, name: "Vertical Farm Produce Futures", text: "Implement a futures contract where buyers lock in price for harvest yield. The settlement price uses VERTICAL_FARMS_YIELD_KG oracle. Provide the solidity code." },
      { id: 58, name: "Bicycle Lane Density Rewards", text: "Write a script that distributes tokens to city districts based on BICYCLE_LANE_DENS improvement. Use a quadratic funding model." },
      { id: 59, name: "Ethical Sourcing Badge", text: "Develop an NFT badge that is minted to suppliers when ETHICAL_SOURCE_COMP_PCT reaches 100%. The badge can be used to access preferential lending rates." },
      { id: 60, name: "Soup Kitchen Liquidity Pool", text: "Create a Uniswap pool where fees (0.05%) are automatically converted into COMMUNAL_SOUP_MEALS donations. Write the hook to call the donation contract on each swap." }
    ]
  },
  {
    title: "61–80: Advanced Tokenomics & Cross‑Chain Governance (Rows 7–8)",
    icon: Settings,
    color: "text-fuchsia-400",
    bg: "bg-fuchsia-400/10",
    prompts: [
      { id: 61, name: "Multi‑Chain Vowel Anchor", text: "Write a CCIP (Chainlink) or Wormhole integration that locks AEIOU tokens on Ethereum and mints a representation on Polygon, using the same MINT_RATE_AEIOU across chains." },
      { id: 62, name: "DAO Treasury Rebalancer", text: "Implement a smart contract that holds the treasury and automatically rebalances across 5 assets based on the weightCoefficient array of row 0. Use a Gelato bot." },
      { id: 63, name: "Volatility‑Adjusted Minting", text: "Modify the minting formula to include volatilityFloor: baseMint * vowelDensity * (1 - volatilityFloor). This reduces minting during high market volatility." },
      { id: 64, name: "Literary Scarcity Auction", text: "Create an auction for the first 100 copies of a newly tokenized poem. The starting price is determined by TEXT_SCARCITY_WEIGHT. Use a variable rate Dutch auction." },
      { id: 65, name: "Semantic Bond Trading", text: "Build a simple exchange where SEMANTIC_INDEX_BOND tokens can be traded. The bond’s interest rate is updated daily via an oracle using the formula." },
      { id: 66, name: "Lexical Velocity Miner", text: "Design a proof‑of‑lexicon where users submit new words and earn tokens proportional to LEXICAL_VELOCITY_COEFF. Write the PoW‑like algorithm." },
      { id: 67, name: "Phonetic Staking Pool", text: "Write a staking pool where the reward rate is dynamic: PHONETIC_STAKE_RATIO * totalPoolYield. Higher phonetic staking ratio boosts APY." },
      { id: 68, name: "Orthography Correction DAO", text: "Create a DAO where members can vote to “forgive” a burn by approving a typo correction. The burn factor is reduced proportionally to votes." },
      { id: 69, name: "Poetic Reserve Cap Breaker", text: "Write a governance proposal that can raise the POETIC_RESERVE_CAP by 10% each quarter, but only if the reserve has been full for 90 days." },
      { id: 70, name: "Cross‑Row Amalgamation Oracle", text: "Build an oracle that aggregates the current values of all 100 vectors and computes a single “MAEIOUR Health Score”. The score is the harmonic mean of all normalized vector values." },
      { id: 71, name: "Telemetry Stream Visualizer", text: "Create a real‑time dashboard (using D3.js) that subscribes to all telemetrySocketEvent names and plots the rolling 10‑minute average of each vector’s active value." },
      { id: 72, name: "Prompt Execution Engine", text: "Write a service that, for each promptInstructionHash, retrieves the prompt from IPFS, sends it to Gemini, and applies the resulting code change to a sandbox environment. Automate the cycle." },
      { id: 73, name: "Gas‑Subsidized Transactions", text: "Implement a relayer that pays gas for low‑balance users to interact with the literary staking contract, using funds from COMP_REINVEST_FEE_ETH to cover costs." },
      { id: 74, name: "Decay Floor Auction", text: "For books that fall into KNOWLEDGE_DECAY_FLOOR, hold a reverse auction where users can bid to “rescue” the book by paying a penalty. The penalty is burned." },
      { id: 75, name: "Lifelong Learning Milestones", text: "Write a smart contract that issues non‑transferrable soulbound tokens for each completed course. The LIFELONG_LEARN_ENTRIES value increases with each milestone." },
      { id: 76, name: "Real Estate Collateral Factor Adjustment", text: "Using the REAL_ESTATE_COLLATERAL oracle, automatically adjust the collateral factor of property tokens in the lending protocol." },
      { id: 77, name: "Supply Chain Insurance Pool", text: "Create a parametric insurance pool that pays out when LOGISTICS_ROUTE_EFF falls below 0.7. Premiums are calculated using the volatility floor." },
      { id: 78, name: "Microgrid Node Discovery", text: "Write a script that uses the MICROGRID_COMM_NODES API to automatically onboard new nodes and issue them a genesis allocation of AEIOU tokens." },
      { id: 79, name: "Vertical Farm Carbon Credits", text: "Compute carbon offsets based on vertical farm yield: each kg of yield generates a carbon credit token. The credit’s value is pegged to the current market price." },
      { id: 80, name: "Bicycle Lane NFT Map", text: "Create an interactive map that mints an NFT for each kilometer of bicycle lane, with metadata including BICYCLE_LANE_DENS. The NFT can be traded or used to vote on infrastructure proposals." }
    ]
  },
  {
    title: "81–100: Final Integration, Scaling, & Cosmic Vision (Row 9 & Beyond)",
    icon: Award,
    color: "text-cyan-400",
    bg: "bg-cyan-400/10",
    prompts: [
      { id: 81, name: "Planetary Literary Index", text: "Build a dashboard that displays a world map, each country’s color intensity based on the average VOWEL_RESONANCE_CONST of works from that region. Use Leaflet.js." },
      { id: 82, name: "Cross‑Conglomerate Debt Netting", text: "Write a smart contract that net‑offs liabilities between the literary DAO, the library DAO, the RWA trust, and the DeFi vault, using a single settlement token." },
      { id: 83, name: "MAEIOUR Singularity Simulator", text: "Using the 10x10 matrix, create a simulation in Python that runs 1000 virtual cycles, evolves the weight coefficients via a genetic algorithm, and outputs the optimal configuration for zero net friction." },
      { id: 84, name: "Human‑AI Co‑Governance Terminal", text: "Build a chat interface where a human operator can type “adjust MINT_RATE_AEIOU to 1.2” and the AI (via Gemini) generates the corresponding governance proposal and submits it on‑chain." },
      { id: 85, name: "Federated Literary Registry", text: "Create a subgraph on The Graph that indexes all vector events across multiple blockchains (Ethereum, Polygon, Arbitrum). Write the schema and mapping handlers." },
      { id: 86, name: "Autopoietic Stability Fund", text: "A smart contract that automatically mints or burns AEIOU tokens to keep the STABILITY_PEG_MARGIN within ±0.02. Implement the control loop." },
      { id: 87, name: "Cross‑Domain Composability Showcase", text: "Write a single transaction that (1) mints a new literary token, (2) uses its vowel density to adjust a real‑estate collateral factor, (3) deposits the collateral into a DeFi vault, (4) donates 1% of yield to a soup kitchen. Provide the multicall data." },
      { id: 88, name: "Oracle Fraud Proofs", text: "For each of the external APIs (OpenLibrary, Polygon.io, etc.), implement a fraud proof circuit that allows anyone to challenge an incorrect value. Use optimistic or zk‑based approach." },
      { id: 89, name: "MAEIOUR Mobile App", text: "Write a prompt for Flutter code that displays the user’s personal “vowel resonance score” based on their typed text, and shows how it affects their token balance." },
      { id: 90, name: "Decentralized Index Fund", text: "Create an ERC‑4626 vault that holds the liquidity sink tokens from all 100 vectors. The vault’s share price represents the MAEIOUR Composite Index." },
      { id: 91, name: "World Library DAO Constitution", text: "Using Gemini, generate a constitution for the World Library DAO that incorporates the 10x10 matrix as its economic bylaws. Output as Markdown." },
      { id: 92, name: "Quantum‑Resistant Vector Commitments", text: "Implement a post‑quantum commitment scheme (e.g., using Falcon or SPHINCS+) for the onChainFormula to ensure long‑term security of the matrix." },
      { id: 93, name: "Eternal Poetic Reserve", text: "Write a smart contract that locks 10% of all minted AEIOU forever in a reserve that can never be moved. The reserve earns yield that is automatically reinvested." },
      { id: 94, name: "Linguistic Carbon Credits", text: "Model a carbon credit based on TEXT_SCARCITY_WEIGHT: rare texts that preserve endangered languages earn carbon credits that can be sold on voluntary markets." },
      { id: 95, name: "Matrix Upgrade Mechanism", text: "Create a timelock contract that allows the DAO to replace the entire 10x10 matrix with a new version, with a 30‑day delay and a mandatory community vote." },
      { id: 96, name: "Inter‑Planetary File System (IPFS) Gateway for Vectors", text: "Pin every matrix state change to IPFS and serve it via a custom gateway. Write a script that verifies the state hash matches the on‑chain record." },
      { id: 97, name: "MAEIOUR Academy", text: "Generate a curriculum (10 modules) that teaches users how to contribute to the matrix. Each module completion mints a LIFELONG_LEARN_ENTRIES NFT." },
      { id: 98, name: "Global Friction‑Free Index", text: "Compute the daily “friction‑free score” as the average of all volatilityFloor inverses. If the score exceeds 0.9, the system issues a “Harmony Dividend” to all token holders." },
      { id: 99, name: "Self‑Writing Documentation", text: "Write a prompt that instructs Gemini to read the entire 10x10 matrix and generate a user manual, API reference, and governance guide – all in one Markdown file." },
      { id: 100, name: "The Final Accomplishment", text: "Execute a single, atomic transaction that: Mints the last possible AEIOU token (reaching poetic reserve cap) - Locks all vector weights to their optimal values (as discovered by the singularity simulator) - Transfers 1% of the treasury to a public goods fund with a note: 'MAEIOUR – forever adaptable, forever human.' - Emits an event MAEIOUR_SINGULARITY_ACHIEVED with the hash of this prompt as proof." }
    ]
  }
];

export default function SovereignPromptMatrixPanel() {
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<number>(0);

  const handleCopy = (text: string, id: number) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="h-full flex flex-col space-y-4 font-sans relative">
      {/* HEADER OVERVIEW */}
      <div className="flex flex-col md:flex-row justify-between border-b border-brand-teal/20 pb-4 gap-4">
        <div>
          <h2 className="text-xl font-display font-black text-white uppercase tracking-widest flex items-center gap-2">
            <Terminal className="h-5 w-5 text-brand-cyan" /> MAEIOUR 100 PROMPTS MATRIX
          </h2>
          <p className="text-xs text-[#8892B0] mt-1 font-mono uppercase tracking-wider">
            10x10 Promptization Matrix targeting full linguistic-asset tokenization & systemic governance.
          </p>
        </div>
      </div>

      {/* CLUSTER SELECTION */}
      <div className="flex overflow-x-auto scroller-custom pb-2 gap-2 flex-shrink-0">
         {PROMPT_CLUSTERS.map((cluster, idx) => {
             const Icon = cluster.icon;
             const isActive = activeTab === idx;
             return (
                 <button
                   key={idx}
                   onClick={() => setActiveTab(idx)}
                   className={`flex items-center gap-2 px-3 py-2 rounded-md border text-left whitespace-nowrap transition-colors ${isActive ? `${cluster.bg} ${cluster.color} border-${cluster.color.split('-')[1]}-400/30` : 'bg-black/30 border-zinc-800 text-zinc-400 hover:text-white'}`}
                 >
                     <Icon className="h-4 w-4" />
                     <span className="text-[10px] font-black tracking-widest uppercase">{cluster.title.split(':')[0]}</span>
                 </button>
             );
         })}
      </div>

      {/* ACTIVE CLUSTER PROMPTS */}
      <div className="flex-1 overflow-y-auto scroller-custom bg-black/20 rounded-lg border border-brand-teal/20 flex flex-col">
          <div className={`p-4 border-b border-zinc-800 ${PROMPT_CLUSTERS[activeTab].bg}`}>
              <h3 className={`text-sm font-black uppercase tracking-widest ${PROMPT_CLUSTERS[activeTab].color} flex items-center gap-2`}>
                   {React.createElement(PROMPT_CLUSTERS[activeTab].icon, { className: "h-5 w-5" })} 
                   {PROMPT_CLUSTERS[activeTab].title}
              </h3>
          </div>
          
          <div className="p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
               {PROMPT_CLUSTERS[activeTab].prompts.map((prompt) => (
                   <div key={prompt.id} className="bg-zinc-900/40 border border-zinc-800 rounded p-4 flex flex-col relative group">
                       <div className="flex justify-between items-start mb-2 gap-4">
                           <div className="flex items-center gap-2">
                               <span className="text-[10px] bg-brand-cyan/20 text-brand-cyan px-2 py-0.5 rounded font-bold">#{prompt.id}</span>
                               <h4 className="text-white font-mono text-xs font-bold tracking-wide">{prompt.name}</h4>
                           </div>
                           <button 
                             onClick={() => handleCopy(prompt.text, prompt.id)}
                             className="text-zinc-500 hover:text-brand-cyan transition-colors"
                             title="Copy Prompt"
                           >
                              {copiedId === prompt.id ? <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider">Copied</span> : <Copy className="h-4 w-4" />}
                           </button>
                       </div>
                       
                       <div className="text-xs text-zinc-400 font-sans leading-relaxed flex-1">
                           {prompt.text}
                       </div>
                   </div>
               ))}
          </div>
      </div>

      <style>{`
        .scroller-custom::-webkit-scrollbar { width: 4px; height: 4px; }
        .scroller-custom::-webkit-scrollbar-track { background: rgba(0, 0, 0, 0.2); }
        .scroller-custom::-webkit-scrollbar-thumb { background: rgba(34, 211, 238, 0.3); border-radius: 4px; }
        .scroller-custom::-webkit-scrollbar-thumb:hover { background: rgba(34, 211, 238, 0.6); }
      `}</style>
    </div>
  );
}
