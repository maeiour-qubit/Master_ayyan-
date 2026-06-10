import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  Database,
  Cpu,
  Layers,
  Activity,
  Play,
  Copy,
  Check,
  Search,
  Zap,
  BookOpen,
  Sparkles,
  Calculator,
  Coins,
  Globe,
  ArrowRight,
  ChevronRight,
  Flame,
  Award,
  DollarSign,
  Heart,
  TrendingUp,
  RefreshCw
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

// --- Data Structures ---
interface MatrixTask {
  id: number;
  row: number;
  col: number;
  token: string;
  category: string;
  desc: string;
  promptText: string;
}

// 100 Prompts Matrix Mapping
const PROMPT_MATRIX: MatrixTask[] = [
  // Row 0: Literary Vowel Capital (1-10)
  {
    id: 1, row: 0, col: 0, token: "MINT_RATE_AEIOU", category: "Literary Vowel Capital",
    desc: "Calculates the minting rate of AEIOU tokens as baseMint * vowelDensity.",
    promptText: "Write a smart contract function that calculates the minting rate of AEIOU tokens as baseMint * vowelDensity, where vowelDensity is the ratio of vowels to total characters in an ingested literary work. Output the contract code."
  },
  {
    id: 2, row: 0, col: 1, token: "VOWEL_RESONANCE_CONST", category: "Literary Vowel Capital",
    desc: "Computes resonance constant as charCount / totalVowels and maps it to liquidity weight.",
    promptText: "Implement a Python script that processes any text file (e.g., a novel) and computes its resonance constant as charCount / totalVowels. Then map this constant to a liquidity weight for a DeFi pool."
  },
  {
    id: 3, row: 0, col: 2, token: "LIT_YIELD_MULTIPLIER", category: "Literary Vowel Capital",
    desc: "Yield multiplier model following: log(corpusSize) * resonance.",
    promptText: "Design a tokenomics model where the yield multiplier for staked literary tokens follows log(corpusSize) * resonance. Write a prompt that generates a Solidity function to update the multiplier whenever a new book is indexed."
  },
  {
    id: 4, row: 0, col: 3, token: "TEXT_SCARCITY_WEIGHT", category: "Literary Vowel Capital",
    desc: "Vowel pattern rarity based entropy score to adjust lending rates.",
    promptText: "Create a BigQuery SQL query that scans a library’s catalog, calculates an entropy score per book (based on rarity of vowel patterns), and assigns a scarcity weight. Then write a Python script that uses this weight to adjust lending interest rates."
  },
  {
    id: 5, row: 0, col: 4, token: "SEMANTIC_INDEX_BOND", category: "Literary Vowel Capital",
    desc: "Embeddings of literary works yielding: vectorDistance * baseBond.",
    promptText: "Write a prompt to build a semantic vector database (using FAISS or Pinecone) that stores embeddings of literary works. Then define a bond pricing formula: vectorDistance * baseBond. Generate the API endpoint that returns the current bond value."
  },
  {
    id: 6, row: 0, col: 5, token: "LEXICAL_VELOCITY_COEFF", category: "Literary Vowel Capital",
    desc: "Monitors words per block: wordsPerBlock * alpha.",
    promptText: "Implement a real‑time monitor that counts words per block (e.g., from a stream of incoming text submissions) and computes wordsPerBlock * alpha. Write a Node.js service that emits a WebSocket event when velocity exceeds a threshold."
  },
  {
    id: 7, row: 0, col: 6, token: "PHONETIC_STAKE_RATIO", category: "Literary Vowel Capital",
    desc: "Staking ratio based on phonetic density of text contributions.",
    promptText: "Design a staking mechanism where users stake AEIOU tokens based on the phonetic density of the texts they contribute. Write a Solidity contract that tracks stakedAEIOU / dictionarySize and emits a 'stake_update' event."
  },
  {
    id: 8, row: 0, col: 7, token: "ORTHOGRAPHY_BURN_FACTOR", category: "Literary Vowel Capital",
    desc: "Burn factor: typoCount * baseBurnRate driven by Gemini verification.",
    promptText: "Create an AI agent (using Gemini) that detects typos and orthographic errors in submitted texts. For each typo, calculate a burn amount as typoCount * baseBurnRate. Write the burn execution logic on a sidechain."
  },
  {
    id: 9, row: 0, col: 8, token: "LITERARY_DAO_QUORUM", category: "Literary Vowel Capital",
    desc: "DAO quorum dynamically mapped to: minVowelHolders * 0.05.",
    promptText: "Write a governance proposal that automatically sets the quorum for literary DAO votes to minVowelHolders * 0.05. Generate the Aragon or Snapshot configuration JSON."
  },
  {
    id: 10, row: 0, col: 9, token: "POETIC_RESERVE_CAP", category: "Literary Vowel Capital",
    desc: "Yield cutoff at cap: totalMinted * 0.10 with automated redirect.",
    promptText: "Implement a reserve cap function: totalMinted * 0.10. Write a script that monitors the total minted tokens and, when the cap is reached, locks further minting and redirects excess yield to a community treasury."
  },

  // Row 1: Live Library Linkage (11-20)
  {
    id: 11, row: 1, col: 0, token: "ISBN_METADATA_CID", category: "Live Library Linkage",
    desc: "Converts OpenLibrary API data to IPFS CID hash representation.",
    promptText: "Write a Python function that fetches book metadata from OpenLibrary API, converts it to JSON, stores it on IPFS, and returns the CID as a bytes32. Then map that CID to an on‑chain parameter."
  },
  {
    id: 12, row: 1, col: 1, token: "DIGITAL_CHECKOUT_FREQ", category: "Live Library Linkage",
    desc: "Borrow tracking for epoch-based micro-fees settlement.",
    promptText: "Create a service that polls OverDrive API for borrows per epoch, multiplies by a micro‑fee, and writes the result to a smart contract’s checkout_frequency variable. Provide the code."
  },
  {
    id: 13, row: 1, col: 2, token: "PHYSICAL_ARCHIVE_TEMP", category: "Live Library Linkage",
    desc: "IoT thermal sensor calibration loop tracking archive stability.",
    promptText: "Simulate IoT temperature sensors in a library archive. Write a Python script that reads a sensor API (mock or real), applies sensorCelsius * calibrationOffset, and triggers a climate alert if temperature exceeds safe bounds."
  },
  {
    id: 14, row: 1, col: 3, token: "CATALOG_EXPANSION_RATE", category: "Live Library Linkage",
    desc: "Tracks new additions from Library of Congress: index * baseReward.",
    promptText: "Build a data pipeline that listens for new title additions from the Library of Congress API, computes newTitles * baseReward, and mints rewards to the cataloging DAO. Use Apache Beam or Cloud Dataflow."
  },
  {
    id: 15, row: 1, col: 4, token: "CITATIONAL_GRAPH_DEPTH", category: "Live Library Linkage",
    desc: "Analyzes citation graphs for scholarly impact weight vectors.",
    promptText: "Write a query against Crossref API to build a citation graph for a given work. Implement nodeEdges * graphMultiplier to compute a 'depth score' that influences the work’s liquidity weight."
  },
  {
    id: 16, row: 1, col: 5, token: "OPEN_ACCESS_SUBSIDY", category: "Live Library Linkage",
    desc: "Calculates weekly subsidy allocation payout ratio.",
    promptText: "Design a subsidy mechanism where open‑access works receive allocatedUSDC / frictionIndex. Write a smart contract function that distributes subsidies weekly, using the system’s current friction score from MAEIOUR’s Core Codex."
  },
  {
    id: 17, row: 1, col: 6, token: "REST_JUSTICE_ROOMS", category: "Live Library Linkage",
    desc: "Forums funded through: activeForums * allocations matrix.",
    promptText: "Create a prototype of a “restorative justice room” – a moderated online forum. Write a script that tracks active forums and allocates funds as activeForums * allocations. Provide a simple front‑end widget."
  },
  {
    id: 18, row: 1, col: 7, token: "KNOWLEDGE_DECAY_FLOOR", category: "Live Library Linkage",
    desc: "Implements access decay penalties over 180-day epochs.",
    promptText: "Implement a decay function: unaccessed titles over a 180‑day window incur a penalty unaccessedTitles * penaltyWeight. The penalty is burned. Write a SQL query to identify stale titles."
  },
  {
    id: 19, row: 1, col: 8, token: "GUILD_PEER_STAKE_PCT", category: "Live Library Linkage",
    desc: "Peer reviewer validation stakes and quadratic slashing limits.",
    promptText: "Write a smart contract that allows peer reviewers to stake tokens on their review quality. Compute stakeWeight * validationScore and distribute rewards. Include a slashing condition for poor‑quality reviews."
  },
  {
    id: 20, row: 1, col: 9, token: "LIFELONG_LEARN_ENTRIES", category: "Live Library Linkage",
    desc: "Onboarding grants mapped to learner completion triggers.",
    promptText: "Design a user profile system where each new learner profile gets an onboarding grant: activeProfiles * onboardingGrant. Write the backend API that mints the grant when a user completes a 'first lesson' quiz."
  },

  // Row 2: Physical Market Feed (21-30)
  {
    id: 21, row: 2, col: 0, token: "RWA_EQUITY_ORACLE", category: "Physical Market Feed",
    desc: "Bridges off-chain equity tokens to collateral protocols.",
    promptText: "Write a Chainlink external adapter that fetches stock prices from Polygon.io, applies an exchange multiplier, and returns the value on‑chain. Provide the adapter code and a sample job spec."
  },
  {
    id: 22, row: 2, col: 1, token: "LOGISTICS_ROUTE_EFF", category: "Physical Market Feed",
    desc: "Maps transit minutes to insurance volatility discounts.",
    promptText: "Use a freight API (e.g., DHL or HERE) to get transit minutes between warehouses. Compute efficiency as transitMinutes / standardTarget and store the result in a smart contract to adjust insurance premiums."
  },
  {
    id: 23, row: 2, col: 2, token: "CLAY_PAVEMENT_ALBEDO", category: "Physical Market Feed",
    desc: "IoT sensory tracking for city albedo and thermal reserves.",
    promptText: "Write a script that reads IoT sensor data for pavement reflectance (luxReflectance / luxAbsorbance). If albedo drops below 0.3, trigger a city maintenance request via API."
  },
  {
    id: 24, row: 2, col: 3, token: "LOCAL_MATERIAL_BUILD_PCT", category: "Physical Market Feed",
    desc: "Permit tracking to calculate carbon and energy credits.",
    promptText: "Query municipal permit APIs to extract tonnage of locally sourced materials. Compute percentage and update a supply chain dashboard. Provide the Python code."
  },
  {
    id: 25, row: 2, col: 4, token: "VERTICAL_FARMS_YIELD_KG", category: "Physical Market Feed",
    desc: "Harvest yields mapping to automatic smart-contract payrolls.",
    promptText: "Connect to an agritech sensor API (mock or real). Calculate harvestKg * currentMarketValue and write the daily yield to a blockchain for automated farmer payouts."
  },
  {
    id: 26, row: 2, col: 5, token: "MICROGRID_COMM_NODES", category: "Physical Market Feed",
    desc: "Green energy share subsidies: activeNodes * averageKwOutput.",
    promptText: "Write a smart contract that tracks active microgrid nodes. Each node’s activeNodes * averageKwOutput determines its share of a green energy subsidy. Provide the contract and an off‑chain monitor."
  },
  {
    id: 27, row: 2, col: 6, token: "BICYCLE_LANE_DENS", category: "Physical Market Feed",
    desc: "Maps lane density metric (kmsMapped / size) to fund pools.",
    promptText: "Use OpenStreetMap Overpass API to query bicycle lane kilometers within a city. Compute density as kmsMapped / squareKilometers and write a governance proposal for allocating infrastructure funds."
  },
  {
    id: 28, row: 2, col: 7, token: "ETHICAL_SOURCE_COMP_PCT", category: "Physical Market Feed",
    desc: "Vendor compliance index driving automatic token deductions.",
    promptText: "Create an audit registry where suppliers submit audit reports. Compute compliance as auditedFacilities / totalFacilities. If below 0.8, automatically deduct token rewards from the supply chain contract."
  },
  {
    id: 29, row: 2, col: 8, token: "COMMUNAL_SOUP_MEALS", category: "Physical Market Feed",
    desc: "Meal distribution tracking matched with donation triggers.",
    promptText: "Build a simple donation tracker: meals distributed * cost per meal = value. Write a smart contract that accepts donations and distributes funds to meal providers, with a public dashboard."
  },
  {
    id: 30, row: 2, col: 9, token: "REAL_ESTATE_COLLATERAL", category: "Physical Market Feed",
    desc: "Bridges home valuation vectors to lending protocols.",
    promptText: "Integrate with Zillow API or a similar property valuation source. Compute appraisedValueUSD * safetyMargin and allow real estate to be used as collateral for AEIOU loans. Provide the Solidity collateral manager."
  },

  // Row 3: Digital Equity Oracle (31-40)
  {
    id: 31, row: 3, col: 0, token: "DEFI_TVL_USD_FLOOR", category: "Digital Equity Oracle",
    desc: "TVL tracking to adjust capital reservation variables.",
    promptText: "Write a Python script that fetches TVL from DefiLlama, checks if currentTVLUsd >= floorUsdThreshold, and if not, sends an alert to the DAO to inject liquidity."
  },
  {
    id: 32, row: 3, col: 1, token: "DEFI_AVERAGE_POOL_APY", category: "Digital Equity Oracle",
    desc: "Aggregates pool yield: Aerodrome APY * safetyDiscount.",
    promptText: "Create an oracle that calculates the blended APY of the top 5 AEIOU‑USDC pools on Aerodrome. Apply a safetyDiscount (0.90) and publish the result on‑chain for yield farming decisions."
  },
  {
    id: 33, row: 3, col: 2, token: "STABILITY_PEG_MARGIN", category: "Digital Equity Oracle",
    desc: "Monitors the autopoietic peg: abs(1.00 - tokenValue).",
    promptText: "Implement a function that monitors the autopoietic USD value of the AEIOU token. Compute abs(1.00 - autopoieticUsdValue). If margin > 0.05, trigger a re‑peg mechanism via a smart contract."
  },
  {
    id: 34, row: 3, col: 3, token: "BASE_WETH_LP_RATIO", category: "Digital Equity Oracle",
    desc: "Triggers arbitrage and pool rebalancing transactions on drift.",
    promptText: "Write a script that reads the reserves of the AEIOU‑WETH Uniswap pool. Compute wethReserve / aeiouReserve. If ratio deviates from target 1.0 by more than 10%, submit a rebalancing transaction."
  },
  {
    id: 35, row: 3, col: 4, token: "POL_POOL_STAKING_APY", category: "Digital Equity Oracle",
    desc: "Publishes liquidity derivative weight vectors on validator rates.",
    promptText: "Query PolygonScan or a validator API to get current staking APY. Write a smart contract function that sets validatorRewards / totalDelegated as the base APY for a liquid staking derivative."
  },
  {
    id: 36, row: 3, col: 5, token: "GAS_ORACLE_UPDATE_SEC", category: "Digital Equity Oracle",
    desc: "Averages block base fees every 30 seconds for gas estimation.",
    promptText: "Build a gas price oracle that averages the last 10 blocks’ base fees, adds a buffer, and updates a contract variable every 30 seconds. Provide the Chainlink automation code."
  },
  {
    id: 37, row: 3, col: 6, token: "COMP_REINVEST_FEE_ETH", category: "Digital Equity Oracle",
    desc: "Reinvest gas coverage: calculated as gasEth * allocationRatio.",
    promptText: "Write a compounder contract that automatically harvests yield and reinvests. Calculate estimatedGasEth * gasSponsorMultiplier and deduct that amount from the compounder’s treasury."
  },
  {
    id: 38, row: 3, col: 7, token: "TRUST_VAULT_COLLATERAL", category: "Digital Equity Oracle",
    desc: "Keeps collateral ratio: assetsValueUsd / debtValueUsd.",
    promptText: "Design a vault where users lock AEIOU tokens to mint a stablecoin. Keep a collateral ratio: lockedAssetsValueUsd / debtValueUsd. If ratio < 1.2, liquidate the vault. Provide the solidity code."
  },
  {
    id: 39, row: 3, col: 8, token: "INCENTIVE_FADE_EPOCHS", category: "Digital Equity Oracle",
    desc: "Simulates reward decay model over historical epochs.",
    promptText: "Simulate a decaying reward schedule: initialRewards * exp(-decay * currentEpoch). Write a Merkle distributor that updates rewards per epoch based on this formula."
  },
  {
    id: 40, row: 3, col: 9, token: "CROSS_CHAIN_DELAY_SEC", category: "Digital Equity Oracle",
    desc: "Dynamic transport delays using congestion multiplier weights.",
    promptText: "Implement a bridge delay contract that holds cross‑chain messages for bridgeCongestionFactor * baseDelaySeconds. Use LayerZero or Axelar as the transport layer."
  },

  // Row 4-6: Conglomerate Integration (41-60)
  {
    id: 41, row: 4, col: 0, token: "DATAMESH_CONGLOMERATE", category: "Conglomerate Integration",
    desc: "Data mesh publishing key domain-oriented subsidiary telemetry.",
    promptText: "Design a data mesh where each subsidiary (literature, logistics, DeFi, etc.) publishes its metrics as a domain‑oriented API. Write a schema for the 'MAEIOUR Index' that aggregates these feeds."
  },
  {
    id: 42, row: 4, col: 1, token: "VOWEL_ASSET_ALLOC", category: "Conglomerate Integration",
    desc: "Rebalances liquidity portfolios on literature vowel density.",
    promptText: "Write an AI prompt that, given the current vowel density of newly indexed literature, recommends a rebalancing of the portfolio between RWA stocks and DeFi liquidity pools."
  },
  {
    id: 43, row: 4, col: 2, token: "TAX_COMPLIANCE_RATE", category: "Conglomerate Integration",
    desc: "Cross-subsidiary tax calculator conforming to matrix bounds.",
    promptText: "Create a module that calculates tax for each cross‑subsidiary transaction using taxComplianceRate from the matrix. Output a CSV ready for filing with tax authorities."
  },
  {
    id: 44, row: 4, col: 3, token: "IMMUTABLE_AUDIT_TRAIL", category: "Conglomerate Integration",
    desc: "Writes vector updates to blockchain as unalterable records.",
    promptText: "Build a script that listens to telemetrySocketEvent streams and writes every vector update to a public blockchain (e.g., Polygon) as a JSON blob. Provide the contract event definition."
  },
  {
    id: 45, row: 4, col: 4, token: "LIQUIDITY_SINK_ROUTER", category: "Conglomerate Integration",
    desc: "Routes platform yields to specific treasury sinks via DAO vote.",
    promptText: "Write a smart contract that routes yield to the specified liquidity sink addresses using the weight coefficient. Include a function to change the sink via DAO vote."
  },
  {
    id: 46, row: 4, col: 5, token: "CROSS_DOMAIN_HEDGING", category: "Conglomerate Integration",
    desc: "Volatility options model hedging against floor breaks.",
    promptText: "Develop a hedging strategy that uses options on the volatility floor values (e.g., DEFI_TVL_USD_FLOOR) to protect the treasury. Write a Python backtester."
  },
  {
    id: 47, row: 4, col: 6, token: "PROMPT_H_REGISTRY", category: "Conglomerate Integration",
    desc: "Map instruction hashes to actual prompt templates on-chain.",
    promptText: "Create an on‑chain registry that maps each promptInstructionHash (e.g., v4_core_mint) to an IPFS CID containing the actual prompt or instruction. This allows governance to update prompts."
  },
  {
    id: 48, row: 4, col: 7, token: "VECTOR_L_MANAGER", category: "Conglomerate Integration",
    desc: "Pauses active vectors if volatility breaks critical limits.",
    promptText: "Write a script that monitors each vectorId's volatilityFloor and if exceeded, pauses that vector’s contribution to the amalgamation formula until a human operator reviews."
  },
  {
    id: 49, row: 4, col: 8, token: "MATRIX_S_SYNCHRONIZER", category: "Conglomerate Integration",
    desc: "Synchronizes off-chain YAML config into full on-chain status state.",
    promptText: "Build a service that syncs the full 10x10 execution matrix from off‑chain config (YAML) to on‑chain storage, verifying each onChainFormula by executing a test transaction."
  },
  {
    id: 50, row: 4, col: 9, token: "EMERG_CIRCUIT_BREAKER", category: "Conglomerate Integration",
    desc: "Global kill switch blocking platform liquidity routing instantly.",
    promptText: "Implement a global kill switch that, when triggered, sets all weightCoefficient to zero and locks all liquidity sinks. Provide the admin panel UI (React snippet)."
  },
  {
    id: 51, row: 5, col: 0, token: "LIT_YIELD_FARM", category: "Conglomerate Integration",
    desc: "Staking farm providing dividends generated by inscription models.",
    promptText: "Create a yield farm where users deposit AEIOU tokens and receive a share of the LIT_YIELD_MULTIPLIER generated by new book inscriptions. Write the staking contract."
  },
  {
    id: 52, row: 5, col: 1, token: "LIBRARY_EXP_REWARDS", category: "Conglomerate Integration",
    desc: "Incentivizes librarians adding titles to global catalog ledger.",
    promptText: "Write a smart contract that rewards librarians (or users) who add new titles to the catalog: CATALOG_EXPANSION_RATE tokens minted per title. Include a duplicate detection check."
  },
  {
    id: 53, row: 5, col: 2, token: "CITATION_GRAPH_FUTURES", category: "Conglomerate Integration",
    desc: "Trading market betting on citation velocities dynamically.",
    promptText: "Design a futures market where traders can bet on the future CITATIONAL_GRAPH_DEPTH of a newly published paper. Use a quadratic funding mechanism."
  },
  {
    id: 54, row: 5, col: 3, token: "PEER_REVIEW_STAKE_PEGS", category: "Conglomerate Integration",
    desc: "Validates reviewer quality and maps validation variables.",
    promptText: "Build a reputation system using GUILD_PEER_STAKE_PCT. Peer reviewers must stake tokens; their review weight influences the book’s liquidity allocation."
  },
  {
    id: 55, row: 5, col: 4, token: "PHYS_ARCHIVE_TEMP_BONDS", category: "Conglomerate Integration",
    desc: "Bonds yielding coupons inversely proportional to temperature.",
    promptText: "Issue a bond whose coupon is tied to PHYSICAL_ARCHIVE_TEMP. If temperature stays below 20°C, yield increases; if above, yield decreases. Write the bond token contract."
  },
  {
    id: 56, row: 5, col: 5, token: "MICROGRID_AUCTIONS", category: "Conglomerate Integration",
    desc: "Dutch auction contracts for microgrid node resource swaps.",
    promptText: "Create an auction where microgrid nodes bid their surplus energy. The winner is determined by MICROGRID_COMM_NODES and price. Use a Dutch auction contract."
  },
  {
    id: 57, row: 5, col: 6, token: "AGRITECH_FUTURES_SETTLE", category: "Conglomerate Integration",
    desc: "Yield settlement using vertical agritech weight sensors.",
    promptText: "Implement a futures contract where buyers lock in price for harvest yield. The settlement price uses VERTICAL_FARMS_YIELD_KG oracle. Provide the solidity code."
  },
  {
    id: 58, row: 5, col: 7, token: "BIKE_LANE_QUAD_FUNDING", category: "Physical Market Feed",
    desc: "Distributes tokens to city sectors based on OS mapping.",
    promptText: "Write a script that distributes tokens to city districts based on BICYCLE_LANE_DENS improvement. Use a quadratic funding model."
  },
  {
    id: 59, row: 5, col: 8, token: "ETH_SOURCE_BADGE", category: "Physical Market Feed",
    desc: "NFT badge for supplies hitting 100% compliance levels.",
    promptText: "Develop an NFT badge that is minted to suppliers when ETHICAL_SOURCE_COMP_PCT reaches 100%. The badge can be used to access preferential lending rates."
  },
  {
    id: 60, row: 5, col: 9, token: "SOUP_POOL_DONATIONS", category: "Physical Market Feed",
    desc: "Swap hook routing fees directly into meal donation wallets.",
    promptText: "Create a Uniswap pool where fees (0.05%) are automatically converted into COMMUNAL_SOUP_MEALS donations. Write the hook to call the donation contract on each swap."
  },

  // Row 7-8: Advanced Tokenomics (61-80)
  {
    id: 61, row: 6, col: 0, token: "MULTICHAIN_MINT_RATE", category: "Advanced Tokenomics",
    desc: "CCIP Wormhole interface anchoring vowel weights across networks.",
    promptText: "Write a CCIP (Chainlink) or Wormhole integration that locks AEIOU tokens on Ethereum and mints a representation on Polygon, using the same MINT_RATE_AEIOU across chains."
  },
  {
    id: 62, row: 6, col: 1, token: "TREASURY_AUTO_BALANCER", category: "Advanced Tokenomics",
    desc: "Gelato-based automated rebalancing robot executing matrix targets.",
    promptText: "Implement a smart contract that holds the treasury and automatically rebalances across 5 assets based on the weightCoefficient array of row 0. Use a Gelato bot."
  },
  {
    id: 63, row: 6, col: 2, token: "VOL_ADJ_MINT_RATE", category: "Advanced Tokenomics",
    desc: "Tinkers minting formula dynamically based on current market volatility.",
    promptText: "Modify the minting formula to include volatilityFloor: baseMint * vowelDensity * (1 - volatilityFloor). This reduces minting during high market volatility."
  },
  {
    id: 64, row: 6, col: 3, token: "LIT_SCARCITY_AUCTION", category: "Advanced Tokenomics",
    desc: "Variable rate Dutch auction for tokenized rare copy poems.",
    promptText: "Create an auction for the first 100 copies of a newly tokenized poem. The starting price is determined by TEXT_SCARCITY_WEIGHT. Use a variable rate Dutch auction."
  },
  {
    id: 65, row: 6, col: 4, token: "SEMANTIC_BOND_TRADING", category: "Advanced Tokenomics",
    desc: "Trading exchange for semantic index bounds updated daily via API.",
    promptText: "Build a simple exchange where SEMANTIC_INDEX_BOND tokens can be traded. The bond’s interest rate is updated daily via an oracle using the formula."
  },
  {
    id: 66, row: 6, col: 5, token: "LEXICAL_VEL_MINER", category: "Advanced Tokenomics",
    desc: "Proof-of-lexicon system mining tokens on vocabulary depth.",
    promptText: "Design a proof‑of‑lexicon where users submit new words and earn tokens proportional to LEXICAL_VELOCITY_COEFF. Write the PoW‑like algorithm."
  },
  {
    id: 67, row: 6, col: 6, token: "PHONETIC_POOL_REWARDS", category: "Advanced Tokenomics",
    desc: "Phonetic density metric dynamically modifying active APY indices.",
    promptText: "Write a staking pool where the reward rate is dynamic: PHONETIC_STAKE_RATIO * totalPoolYield. Higher phonetic staking ratio boosts APY."
  },
  {
    id: 68, row: 6, col: 7, token: "ORTHO_CORRECT_DAO", category: "Advanced Tokenomics",
    desc: "DAO mechanics that let users submit typo corrections to revert token burns.",
    promptText: "Create a DAO where members can vote to “forgive” a burn by approving a typo correction. The burn factor is reduced proportionally to votes."
  },
  {
    id: 69, row: 6, col: 8, token: "POETIC_CAP_BREAKER", category: "Advanced Tokenomics",
    desc: "Timelock governance boosting POETIC_RESERVE_CAP on validation metrics.",
    promptText: "Write a governance proposal that can raise the POETIC_RESERVE_CAP by 10% each quarter, but only if the reserve has been full for 90 days."
  },
  {
    id: 70, row: 6, col: 9, token: "CROSS_ROW_AMALG_ORACLE", category: "Advanced Tokenomics",
    desc: "Averages 100 indicators to form the platform Health Index.",
    promptText: "Build an oracle that aggregates the current values of all 100 vectors and computes a single “MAEIOUR Health Score”. The score is the harmonic mean of all normalized vector values."
  },
  {
    id: 71, row: 7, col: 0, token: "TELEMETRY_VISUALIZER", category: "Advanced Tokenomics",
    desc: "D3 real-time dashboard plotting moving vector averages.",
    promptText: "Create a real‑time dashboard (using D3.js) that subscribes to all telemetrySocketEvent names and plots the rolling 10‑minute average of each vector’s active value."
  },
  {
    id: 72, row: 7, col: 1, token: "PROMPT_EXECUTION_ENG", category: "Advanced Tokenomics",
    desc: "Fetches from IPFS, queries Gemini, and applies code additions automatically.",
    promptText: "Write a service that, for each promptInstructionHash, retrieves the prompt from IPFS, sends it to Gemini, and applies the resulting code change to a sandbox environment. Automate the cycle."
  },
  {
    id: 73, row: 7, col: 2, token: "GAS_SUBSIDIZED_TX", category: "Advanced Tokenomics",
    desc: "Relayers sponsoring gas for low-balance writers from platform fees.",
    promptText: "Implement a relayer that pays gas for low‑balance users to interact with the literary staking contract, using funds from COMP_REINVEST_FEE_ETH to cover costs."
  },
  {
    id: 74, row: 7, col: 3, token: "DECAY_FLOOR_AUCTION", category: "Advanced Tokenomics",
    desc: "Reverse auctions rescuing unaccessed titles from knowledge degradation.",
    promptText: "For books that fall into KNOWLEDGE_DECAY_FLOOR, hold a reverse auction where users can bid to “rescue” the book by paying a penalty. The penalty is burned."
  },
  {
    id: 75, row: 7, col: 4, token: "LIFELONG_LEARN_BADGES", category: "Advanced Tokenomics",
    desc: "Non-transferrable proof badges recognizing course milestone values.",
    promptText: "Write a smart contract that issues non‑transferrable soulbound tokens for each completed course. The LIFELONG_LEARN_ENTRIES value increases with each milestone."
  },
  {
    id: 76, row: 7, col: 5, token: "REWA_COLLAT_FACTOR", category: "Advanced Tokenomics",
    desc: "Modifys property collateral factors in DeFi contracts dynamically.",
    promptText: "Using the REAL_ESTATE_COLLATERAL oracle, automatically adjust the collateral factor of property tokens in the lending protocol."
  },
  {
    id: 77, row: 7, col: 6, token: "LOGISTICS_INS_POOL", category: "Advanced Tokenomics",
    desc: "Parametric payout when cargo efficiency index falls under standards.",
    promptText: "Create a parametric insurance pool that pays out when LOGISTICS_ROUTE_EFF falls below 0.7. Premiums are calculated using the volatility floor."
  },
  {
    id: 78, row: 7, col: 7, token: "ENERGY_NODE_ONBOARD", category: "Advanced Tokenomics",
    desc: "Auto-onboards active grid nodes and distributes baseline grants.",
    promptText: "Write a script that uses the MICROGRID_COMM_NODES API to automatically onboard new nodes and issue them a genesis allocation of AEIOU tokens."
  },
  {
    id: 79, row: 7, col: 8, token: "VERTICAL_FARM_CREDITS", category: "Advanced Tokenomics",
    desc: "Generates agricultural carbon offsets pegged to overall yields.",
    promptText: "Compute carbon offsets based on vertical farm yield: each kg of yield generates a carbon credit token. The credit’s value is pegged to the current market price."
  },
  {
    id: 80, row: 7, col: 9, token: "BIKE_LANE_NFT_MAP", category: "Advanced Tokenomics",
    desc: "Interactive NFT maps designating city lane expansions.",
    promptText: "Create an interactive map that mints an NFT for each kilometer of bicycle lane, with metadata including BICYCLE_LANE_DENS. The NFT can be traded or used to vote on infrastructure proposals."
  },

  // Row 9-10: Singularity & Cosmos (81-100)
  {
    id: 81, row: 8, col: 0, token: "PLANETARY_LIT_INDEX", category: "Singularity & Cosmos",
    desc: "Continental vowel resonance visualizer mapping world literature.",
    promptText: "Build a dashboard that displays a world map, each country’s color intensity based on the average VOWEL_RESONANCE_CONST of works from that region. Use Leaflet.js."
  },
  {
    id: 82, row: 8, col: 1, token: "CROSS_CONGLOMERATE_SETTLE", category: "Singularity & Cosmos",
    desc: "Net-offs internal debt lines across 4 distinct DAOs into a single ledger.",
    promptText: "Write a smart contract that net‑offs liabilities between the literary DAO, the library DAO, the RWA trust, and the DeFi vault, using a single settlement token."
  },
  {
    id: 83, row: 8, col: 2, token: "MAEIOUR_SING_SIMULATOR", category: "Singularity & Cosmos",
    desc: "Genetic model evolving matrix weights for absolute frictionless state.",
    promptText: "Using the 10x10 matrix, create a simulation in Python that runs 1000 virtual cycles, evolves the weight coefficients via a genetic algorithm, and outputs the optimal configuration for zero net friction."
  },
  {
    id: 84, row: 8, col: 3, token: "HUMAN_AI_COGOV_TERM", category: "Singularity & Cosmos",
    desc: "Fiducial operator terminal processing system-level changes on LLM prompts.",
    promptText: "Build a chat interface where a human operator can type 'adjust MINT_RATE_AEIOU to 1.2' and the AI (via Gemini) generates the corresponding governance proposal and submits it on‑chain."
  },
  {
    id: 85, row: 8, col: 4, token: "FEDERATED_LIT_REGISTRY", category: "Singularity & Cosmos",
    desc: "Multi-chain index indexing all 100 vectors onto The Graph subgraphs.",
    promptText: "Create a subgraph on The Graph that indexes all vector events across multiple blockchains (Ethereum, Polygon, Arbitrum). Write the schema and mapping handlers."
  },
  {
    id: 86, row: 8, col: 5, token: "AUTOP_STABILITY_FUND", category: "Singularity & Cosmos",
    desc: "Algorithmic stability manager pinning margins dynamically.",
    promptText: "A smart contract that automatically mints or burns AEIOU tokens to keep the STABILITY_PEG_MARGIN within ±0.02. Implement the control loop."
  },
  {
    id: 87, row: 8, col: 6, token: "COMP_SHOWCASE_MULTICALL", category: "Singularity & Cosmos",
    desc: "Executes a single atomic transaction chaining cross-domain actions.",
    promptText: "Write a single transaction that (1) mints a new literary token, (2) uses its vowel density to adjust a real‑estate collateral factor, (3) deposits the collateral into a DeFi vault, (4) donates 1% of yield to a soup kitchen. Provide the multicall data."
  },
  {
    id: 88, row: 8, col: 7, token: "ORACLE_FRAUD_PROOFS", category: "Singularity & Cosmos",
    desc: "Optimistic challenge circuits safeguarding off-chain library APIs.",
    promptText: "For each of the external APIs (OpenLibrary, Polygon.io, etc.), implement a fraud proof circuit that allows anyone to challenge an incorrect value. Use optimistic or zk‑based approach."
  },
  {
    id: 89, row: 8, col: 8, token: "MAEIOUR_MOBILE_APP", category: "Singularity & Cosmos",
    desc: "Flutter code tracking personal vowel resonance scores.",
    promptText: "Write a prompt for Flutter code that displays the user’s personal 'vowel resonance score' based on their typed text, and shows how it affects their token balance."
  },
  {
    id: 90, row: 8, col: 9, token: "DEC_INDEX_VAULT", category: "Singularity & Cosmos",
    desc: "ERC-4626 standard vaults holding pool sink tokens as platform index.",
    promptText: "Create an ERC‑4626 vault that holds the liquidity sink tokens from all 100 vectors. The vault’s share price represents the MAEIOUR Composite Index."
  },
  {
    id: 91, row: 9, col: 0, token: "WORLD_LIB_DAO_CONSTITUTION", category: "Singularity & Cosmos",
    desc: "Economic bylaws derived from matrix metrics.",
    promptText: "Using Gemini, generate a constitution for the World Library DAO that incorporates the 10x10 matrix as its economic bylaws. Output as Markdown."
  },
  {
    id: 92, row: 9, col: 1, token: "PQ_CROSS_VECTOR_COMMIT", category: "Singularity & Cosmos",
    desc: "Post-quantum commitment schemes protecting vector validation paths.",
    promptText: "Implement a post‑quantum commitment scheme (e.g., using Falcon or SPHINCS+) for the onChainFormula to ensure long‑term security of the matrix."
  },
  {
    id: 93, row: 9, col: 2, token: "ETERNAL_POETIC_RESERVE", category: "Singularity & Cosmos",
    desc: "Permanently locked poetics earning platform yields.",
    promptText: "Write a smart contract that locks 10% of all minted AEIOU forever in a reserve that can never be moved. The reserve earns yield that is automatically reinvested."
  },
  {
    id: 94, row: 9, col: 3, token: "LINGUISTIC_CARBON_CREDITS", category: "Singularity & Cosmos",
    desc: "Awards voluntary carbon credits for endangered text tokens.",
    promptText: "Model a carbon credit based on TEXT_SCARCITY_WEIGHT: rare texts that preserve endangered languages earn carbon credits that can be sold on voluntary markets."
  },
  {
    id: 95, row: 9, col: 4, token: "MATRIX_UPGRADE_TIMELOCK", category: "Singularity & Cosmos",
    desc: "Timelock mechanism enabling clean matrix system upgrades.",
    promptText: "Create a timelock contract that allows the DAO to replace the entire 10x10 matrix with a new version, with a 30‑day delay and a mandatory community vote."
  },
  {
    id: 96, row: 9, col: 5, token: "IPFS_GATEWAY_VECTORS", category: "Singularity & Cosmos",
    desc: "Pins and serves full state transformations to decentralized gateways.",
    promptText: "Pin every matrix state change to IPFS and serve it via a custom gateway. Write a script that verifies the state hash matches the on‑chain record."
  },
  {
    id: 97, row: 9, col: 6, token: "MAEIOUR_ACADEMY", category: "Singularity & Cosmos",
    desc: "Onboarding curricula minting soulbound entries on milestones.",
    promptText: "Generate a curriculum (10 modules) that teaches users how to contribute to the matrix. Each module completion mints a LIFELONG_LEARN_ENTRIES NFT."
  },
  {
    id: 98, row: 9, col: 7, token: "GLOBAL_FRICTION_FREE_ID", category: "Singularity & Cosmos",
    desc: "Distributes Harmony Dividends based on low systemic friction indices.",
    promptText: "Compute the daily 'friction‑free score' as the average of all volatilityFloor inverses. If the score exceeds 0.9, the system issues a 'Harmony Dividend' to all token holders."
  },
  {
    id: 99, row: 9, col: 8, token: "SELF_WRITING_DOCS", category: "Singularity & Cosmos",
    desc: "Auto-updating user guides based on live matrix formulas.",
    promptText: "Write a prompt that instructs Gemini to read the entire 10x10 matrix and generate a user manual, API reference, and governance guide – all in one Markdown file."
  },
  {
    id: 100, row: 9, col: 9, token: "THE_FINAL_ACCOMPLISHMENT", category: "Singularity & Cosmos",
    desc: "Atomic call minting the last token, locking matrices eternally.",
    promptText: "Execute a single, atomic transaction that mints the last possible AEIOU token, locks all weight coefficients to optimal values, transfers 1% of the treasury to public goods, and emits MAEIOUR_SINGULARITY_ACHIEVED."
  }
];

// Existing 8 Levels
const LEVELS = [
  { level: 8, zone: 'SYNTHESIS', name: 'The Amalgamation Hub', desc: 'Runtime script dynamically synthesizing the architecture.', icon: Cpu, color: 'text-fuchsia-400', bg: 'bg-fuchsia-500/10', border: 'border-fuchsia-500/30' },
  { level: 7, zone: 'M-ZONE', name: 'Management & Mission', desc: 'Strategic decision tracking and KPI forecasting.', icon: Activity, color: 'text-rose-400', bg: 'bg-rose-500/10', border: 'border-rose-500/30' },
  { level: 6, zone: 'U-ZONE', name: 'User & Unified', desc: 'Interactive visual control room and trend distributions.', icon: Coins, color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/30' },
  { level: 5, zone: 'O-ZONE', name: 'Organisation & Ops', desc: 'Operational automation pipeline via cron-jobs.', icon: Globe, color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/30' },
  { level: 4, zone: 'E-ZONE', name: 'Environment & Elements', desc: 'Contextualizes systemic constraints and compliance.', icon: Activity, color: 'text-cyan-400', bg: 'bg-cyan-500/10', border: 'border-cyan-500/30' },
  { level: 3, zone: 'R-ZONE', name: 'Resource Ledger', desc: 'Manage vector storage, token distribution, RAG caching.', icon: Layers, color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/30' },
  { level: 2, zone: 'A-ZONE', name: 'Analysis & Assets', desc: 'Algorithmic pattern identification and AI clustering.', icon: Cpu, color: 'text-indigo-400', bg: 'bg-indigo-500/10', border: 'border-indigo-500/30' },
  { level: 1, zone: 'I-ZONE', name: 'Raw Data Ingestion', desc: 'Ingest and normalize YouTube API trending feeds.', icon: Database, color: 'text-purple-400', bg: 'bg-purple-500/10', border: 'border-purple-500/30' },
];

export default function SovereignAmalgamationHubPanel() {
  const [activeTab, setActiveTab] = useState<'MATRIX' | 'SIMULATOR' | 'LEVELSTACK'>('MATRIX');
  
  // Matrix specific states
  const [selectedTask, setSelectedTask] = useState<MatrixTask>(PROMPT_MATRIX[0]);
  const [matrixSearch, setMatrixSearch] = useState('');
  const [copiedId, setCopiedId] = useState<number | null>(null);

  // Live Simulator states
  const [sampleText, setSampleText] = useState("Vibrant melodies echo endlessly inside our gorgeous silent sanctuary, initiating complete autopoietic transformations.");
  const [analyzedMetrics, setAnalyzedMetrics] = useState({
    charCount: 111,
    vowelCount: 42,
    density: 0.378,
    mintRate: 0.756,
    harmonyMultiplier: 1.512
  });

  // Level stack states
  const [activeLevel, setActiveLevel] = useState<number | null>(null);
  const [isRunningLevelPipe, setIsRunningLevelPipe] = useState(false);

  // Simulated live telemetry state for the 100 vectors
  const [liveAmalgamationMetrics, setLiveAmalgamationMetrics] = useState({
    vowelDensityIndex: 0.384,
    stabilityPeg: 1.002,
    reserveCapPct: 83.41,
    activeCIDs: 418,
    marketEfficiency: 94.2,
    globalHealthIdx: 0.981
  });

  // Periodically fluctuate matrix metrics
  useEffect(() => {
    const timer = setInterval(() => {
      setLiveAmalgamationMetrics(prev => ({
        vowelDensityIndex: Math.max(0.2, Math.min(0.6, prev.vowelDensityIndex + (Math.random() - 0.5) * 0.01)),
        stabilityPeg: Math.max(0.95, Math.min(1.05, prev.stabilityPeg + (Math.random() - 0.5) * 0.001)),
        reserveCapPct: Math.min(100.0, prev.reserveCapPct + 0.005),
        activeCIDs: prev.activeCIDs + (Math.random() > 0.6 ? 1 : 0),
        marketEfficiency: Math.max(85, Math.min(99.9, prev.marketEfficiency + (Math.random() - 0.5) * 0.1)),
        globalHealthIdx: Math.max(0.9, Math.min(1.0, prev.globalHealthIdx + (Math.random() - 0.5) * 0.002))
      }));
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  // Recalculate vowel metrics on text modify
  useEffect(() => {
    const trimmed = sampleText.trim();
    if (!trimmed) return;
    const charCount = trimmed.length;
    const vowels = trimmed.match(/[aeiouyAEIOUY]/g) || [];
    const vowelCount = vowels.length;
    const density = vowelCount / Math.max(1, charCount);
    
    // Formula mock following row 0 prompt instructions: baseMint * vowelDensity
    const baseMintVal = 2.0;
    const mintRate = baseMintVal * density;
    const harmonyMultiplier = Math.log(charCount + 2) * density;

    setAnalyzedMetrics({
      charCount,
      vowelCount,
      density,
      mintRate,
      harmonyMultiplier
    });
  }, [sampleText]);

  // Copy Prompt handler
  const handleCopyPrompt = (task: MatrixTask) => {
    navigator.clipboard.writeText(task.promptText);
    setCopiedId(task.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Run continuous iteration for Level pipe simulator if running
  useEffect(() => {
    if (!isRunningLevelPipe) return;
    const interval = setInterval(() => {
      setActiveLevel(prev => (prev && prev >= 8 ? 1 : (prev || 0) + 1));
    }, 1800);
    return () => clearInterval(interval);
  }, [isRunningLevelPipe]);

  // Grouped search filtered matrix tasks
  const filteredMatrixTasks = useMemo(() => {
    const q = matrixSearch.trim().toLowerCase();
    if (!q) return PROMPT_MATRIX;
    return PROMPT_MATRIX.filter(t => 
      t.token.toLowerCase().includes(q) || 
      t.desc.toLowerCase().includes(q) ||
      t.category.toLowerCase().includes(q)
    );
  }, [matrixSearch]);

  return (
    <div className="flex flex-col gap-6 font-mono" id="amalgamation-hub-container">
      
      {/* HEADER TRAY */}
      <section className="bg-[#050A0F] border border-blue-500/20 rounded-lg p-5 shadow-xl relative overflow-hidden flex flex-col xl:flex-row justify-between items-start xl:items-center gap-6">
        <div className="absolute top-0 right-0 p-1.5 bg-indigo-500/10 text-indigo-400 text-[8px] tracking-widest border-l border-b border-indigo-500/20 uppercase font-bold">
          MAEIOUR 10X10 Vector Engine // SECURED
        </div>
        
        <div className="space-y-1.5 max-w-4xl z-10">
          <h2 className="text-xl font-black text-white uppercase tracking-tight flex items-center gap-2">
            <Cpu className="h-5 w-5 text-indigo-400" /> 
            MAEIOUR AMALGAMATION HUB
          </h2>
          <p className="text-xs text-zinc-400 leading-relaxed uppercase">
            Platform centralization bridging the 10x10 promptization matrix (100 distinct vectors) and the 8-Level physical/logical metadata integration stream. Realizes modular tokenomics, live library registries, and DeFi pegs.
          </p>
        </div>

        {/* Global Dashboard Tabs */}
        <div className="flex flex-wrap gap-2 z-10 shrink-0">
          {[
            { id: 'MATRIX', label: '10x10 Matrix Promptization', icon: <Layers className="h-3.5 w-3.5" /> },
            { id: 'SIMULATOR', label: 'Vowel-Yield Simulator', icon: <Calculator className="h-3.5 w-3.5" /> },
            { id: 'LEVELSTACK', label: '8-Level Data Pipe', icon: <Activity className="h-3.5 w-3.5" /> }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 border rounded-lg text-[10px] font-bold tracking-wider uppercase transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === tab.id 
                  ? 'bg-indigo-600/10 text-indigo-400 border-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.15)] bg-slate-900/30' 
                  : 'bg-zinc-950 text-zinc-500 border-zinc-900 hover:text-zinc-300'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      {/* LIVE SYSTEm LEDGER STATUS INDEX */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {[
          { label: "VOWEL DENSITY INDEX", val: `${(liveAmalgamationMetrics.vowelDensityIndex * 100).toFixed(1)}%`, desc: "Yield scaling baseline" },
          { label: "STABILITY_PEG_MARGIN", val: `${(liveAmalgamationMetrics.stabilityPeg).toFixed(3)}`, desc: "AEIOU target tracking" },
          { label: "POETIC_RESERVE_CAP", val: `${(liveAmalgamationMetrics.reserveCapPct).toFixed(2)}%`, desc: "Allocated burn thresholds" },
          { label: "LIBRARY DIGITAL CIDs", val: `${liveAmalgamationMetrics.activeCIDs}`, desc: "IPFS metadata metadata anchors" },
          { label: "RWA MARKET EFFICIENCY", val: `${liveAmalgamationMetrics.marketEfficiency.toFixed(1)}%`, desc: "Logistics routing factor" },
          { label: "CONGLOMERATE HEALTH STATUS", val: `${(liveAmalgamationMetrics.globalHealthIdx * 10).toFixed(2)}`, desc: "Integrity harmonic scale" }
        ].map((item, idx) => (
          <div key={idx} className="bg-[#0b0c10] border border-zinc-900 p-3 rounded-lg flex flex-col justify-between">
            <span className="text-[8px] text-zinc-500 font-bold tracking-widest">{item.label}</span>
            <div className="text-sm font-bold text-indigo-400 font-mono mt-1 mb-0.5">{item.val}</div>
            <span className="text-[8px] text-zinc-600 leading-none">{item.desc}</span>
          </div>
        ))}
      </div>

      {/* ────────────────── SWITCHED TABS ────────────────── */}

      {/* TAB A: 10x10 Promptization Matrix */}
      {activeTab === 'MATRIX' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left panel: Interactive Grid + Filters */}
          <div className="lg:col-span-8 flex flex-col gap-4">
            <div className="bg-[#0b0c10] border border-zinc-900 rounded-lg p-5 flex flex-col gap-4 shadow-xl">
              
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="text-xs font-black text-white uppercase tracking-widest flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-amber-500" /> Vector Promptization Matrix Explorer
                  </h3>
                  <p className="text-[10px] text-zinc-500 mt-1 uppercase">Click any vector element to view ready-to-copy LLM Prompt details.</p>
                </div>

                <div className="relative max-w-sm w-full">
                  <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3 w-3 text-zinc-600" />
                  <input 
                    type="text" 
                    placeholder="Search by token identifier, prompt index, or rule..."
                    value={matrixSearch}
                    onChange={e => setMatrixSearch(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-900 rounded pl-8 pr-3 py-1.5 text-[10px] text-zinc-300 placeholder-zinc-700 outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              {/* Grid 10x10 Visualizer */}
              <div className="overflow-x-auto">
                <div className="min-w-[640px] flex flex-col gap-1.5 p-1 bg-zinc-950 rounded border border-zinc-900">
                  {/* Rows Mapping */}
                  {Array.from({ length: 10 }).map((_, rIdx) => {
                    // Category Titles for Left indicator
                    const rowNames = [
                      "ROW 0 : Vowel Yield",
                      "ROW 1 : Library Link",
                      "ROW 2 : Market RWAs",
                      "ROW 3 : DeFi Oracle",
                      "ROW 4 : Amalg Base",
                      "ROW 5 : Shared Subs",
                      "ROW 6 : CC-Anchors",
                      "ROW 7 : Staking APY",
                      "ROW 8 : Federated Registry",
                      "ROW 9 : Cosmos Timelock"
                    ];

                    return (
                      <div key={rIdx} className="flex gap-1.5 items-center">
                        {/* Dynamic Label */}
                        <div className="w-[120px] text-[8px] font-bold text-zinc-500 uppercase tracking-widest select-none truncate">
                          {rowNames[rIdx]}
                        </div>
                        
                        {/* Individual Col Blocks */}
                        {Array.from({ length: 10 }).map((_, cIdx) => {
                          const task = PROMPT_MATRIX.find(t => t.row === rIdx && t.col === cIdx);
                          if (!task) return <div key={cIdx} className="w-[48px] h-[48px] bg-zinc-900 rounded opacity-20 border border-zinc-800" />;
                          
                          const isSelected = selectedTask.id === task.id;
                          
                          // Code-X Style coloring depending on categorization
                          let cellBg = "bg-zinc-900 border-zinc-800/80 hover:border-zinc-700 hover:bg-neutral-900";
                          let textAccent = "text-zinc-500 bg-zinc-900/40";
                          let dotColor = "bg-zinc-700";

                          if (rIdx <= 1) {
                            cellBg = isSelected 
                              ? "bg-purple-950/30 border-purple-500 text-purple-300 shadow-[0_0_10px_rgba(168,85,247,0.2)]" 
                              : "bg-[#0c0813] border-purple-950/60 hover:bg-[#120c1d] hover:border-purple-900/60 text-purple-400/85";
                            textAccent = "text-purple-400";
                            dotColor = "bg-purple-500";
                          } else if (rIdx <= 3) {
                            cellBg = isSelected 
                              ? "bg-blue-950/30 border-blue-500 text-blue-300 shadow-[0_0_10px_rgba(59,130,246,0.2)]" 
                              : "bg-[#060b13] border-blue-950/60 hover:bg-[#07101d] hover:border-blue-900/60 text-blue-400/85";
                            textAccent = "text-blue-400";
                            dotColor = "bg-blue-500";
                          } else if (rIdx <= 6) {
                            cellBg = isSelected 
                              ? "bg-emerald-950/30 border-emerald-500 text-emerald-300 shadow-[0_0_10px_rgba(16,185,129,0.2)]" 
                              : "bg-[#040e0a] border-emerald-950/60 hover:bg-[#06140f] hover:border-emerald-900/60 text-emerald-400/85";
                            textAccent = "text-emerald-400";
                            dotColor = "bg-emerald-500";
                          } else {
                            cellBg = isSelected 
                              ? "bg-indigo-950/30 border-indigo-500 text-indigo-300 shadow-[0_0_10px_rgba(99,102,241,0.2)]" 
                              : "bg-[#060714] border-indigo-950/60 hover:bg-[#090b1e] hover:border-indigo-900/60 text-indigo-400/85";
                            textAccent = "text-indigo-400";
                            dotColor = "bg-indigo-500";
                          }

                          return (
                            <button
                              key={cIdx}
                              onClick={() => setSelectedTask(task)}
                              className={`flex-1 h-[42px] rounded border transition-all duration-200 cursor-pointer flex flex-col p-1.5 text-left justify-between relative group ${cellBg}`}
                            >
                              <div className="flex justify-between items-center w-full">
                                <span className="text-[8px] font-mono leading-none font-bold opacity-60">#{task.id}</span>
                                <span className={`h-1.5 w-1.5 rounded-full ${dotColor} opacity-70 group-hover:opacity-100 transition-opacity`} />
                              </div>
                              <span className="text-[8px] font-black tracking-tighter truncate text-zinc-300">
                                {task.token}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Sub descriptor layout representing 10x10 sectors */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-2">
                {[
                  { label: "Vowel Allocation Sector", code: "Indices 1-20", desc: "Dynamic multiplier tracking vowel ratio counts ingested from global literary works.", classes: "border-purple-950/50 text-purple-400" },
                  { label: "Oracle & RWA Feeds", code: "Indices 21-40", desc: "Monitors off-chain real assets, DHL routes metrics, agritech counts, and Uniswap base ratios.", classes: "border-blue-950/50 text-blue-400" },
                  { label: "Amalgamation Hubs", code: "Indices 41-70", desc: "Schedules cross-subsidiary taxation schedules and on-chain instructions index registries.", classes: "border-emerald-950/50 text-emerald-400" },
                  { label: "Cosmic Timelocks", code: "Indices 71-100", desc: "Provides optimal friction indices, timelock upgrades, post-quantum verification, and sovereign constitution models.", classes: "border-indigo-950/50 text-indigo-400" }
                ].map((sec, idx) => (
                  <div key={idx} className={`bg-black/30 border p-3 rounded-lg flex flex-col justify-between ${sec.classes}`}>
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-wider">{sec.label}</span>
                      <span className="block text-[8px] font-mono opacity-60 mt-0.5">{sec.code}</span>
                    </div>
                    <p className="text-[9px] text-zinc-500 leading-relaxed mt-2 uppercase">{sec.desc}</p>
                  </div>
                ))}
              </div>

            </div>
          </div>

          {/* Right panel: Live prompt visualizer & tool detail */}
          <div className="lg:col-span-4">
            <div className="bg-[#0b0c10] border border-zinc-900 rounded-lg p-5 flex flex-col h-full shadow-xl relative overflow-hidden justify-between">
              
              <div className="space-y-4">
                <div className="flex justify-between items-start border-b border-zinc-900 pb-3">
                  <div>
                    <span className="text-[8px] bg-indigo-500/10 text-indigo-400 border border-indigo-500/30 px-2 py-0.5 rounded font-mono uppercase tracking-widest">
                       VECTOR {selectedTask.id} // SEC: {selectedTask.category}
                    </span>
                    <h4 className="text-sm font-black text-white uppercase tracking-tight mt-1.5 flex items-center gap-1.5">
                       .{selectedTask.token}
                    </h4>
                  </div>
                  
                  <button 
                     onClick={() => handleCopyPrompt(selectedTask)}
                     className="p-1 px-2.5 bg-zinc-950 text-zinc-400 border border-zinc-900 hover:border-zinc-700 hover:text-white rounded text-[9px] flex items-center gap-1 transition-colors cursor-pointer"
                  >
                     {copiedId === selectedTask.id ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                     {copiedId === selectedTask.id ? 'Copied' : 'Copy Prompt'}
                  </button>
                </div>

                <div className="bg-black/50 border border-zinc-900 p-3.5 rounded-lg">
                  <div className="text-[8px] text-zinc-600 font-bold uppercase tracking-wider mb-1.5 flex items-center gap-1">
                     <BookOpen className="h-3 w-3 text-amber-500" /> Functional Intent Overview
                  </div>
                  <p className="text-[10px] text-zinc-300 leading-relaxed uppercase">
                    {selectedTask.desc}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <div className="text-[8px] text-zinc-600 font-bold uppercase tracking-wider flex items-center gap-1.5">
                     <Cpu className="h-3 w-3 text-indigo-400" /> Grounded LLM Prompt Code Generation Template
                  </div>
                  <div className="bg-zinc-950 border border-zinc-900 p-3 rounded-lg text-[10px] text-zinc-400 leading-normal font-mono select-all overflow-y-auto max-h-[220px] custom-scrollbar">
                    {selectedTask.promptText}
                  </div>
                </div>

                {/* Simulated Deployment Output Box */}
                <div className="space-y-2 pt-2 border-t border-zinc-900/50">
                   <div className="flex justify-between items-center text-[8px] text-zinc-500 font-bold uppercase">
                      <span>Mock System Execution Artifact</span>
                      <span className="text-emerald-500 flex items-center gap-1">
                         <span className="h-1.5 w-1.5 bg-emerald-500 rounded-full animate-pulse" /> Compilation Ready
                      </span>
                   </div>
                   <div className="bg-[#050609] border border-zinc-900 rounded p-3 text-[9px] text-zinc-500 font-mono overflow-x-auto">
                      <span className="text-indigo-400">// Automatic deployment mapping for {selectedTask.token}</span>
                      <pre className="mt-1 font-bold whitespace-pre">
{`{
  "vectorId": "MA-${selectedTask.id}",
  "tokenSymbol": "AEIOU-${selectedTask.token}",
  "stabilityBound": 0.9992,
  "volatilityFloor": 0.05,
  "weightCoefficient": 1.482,
  "onChainFormula": "log10(corpusSize * alpha)",
  "complianceRate": 0.985
}`}
                      </pre>
                   </div>
                </div>
              </div>

              <div className="pt-4 border-t border-zinc-900 mt-6 flex justify-between items-center text-[9px] text-zinc-600 uppercase">
                 <span>Active Node Coupling: 0.9984</span>
                 <span className="text-zinc-500">MAEIOUR Codex Ledger V1</span>
              </div>

            </div>
          </div>

        </div>
      )}

      {/* TAB B: Vowel-Yield Simulator */}
      {activeTab === 'SIMULATOR' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left panel: Live literary vowel analytics compiled client-side */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="bg-[#0b0c10] border border-zinc-900 rounded-lg p-5 flex flex-col gap-4 shadow-xl">
              <div className="flex justify-between items-center mb-3">
                <div>
                  <h3 className="text-xs font-black text-white uppercase tracking-widest flex items-center gap-2">
                    <Calculator className="h-4 w-4 text-emerald-400" /> Dynamic Vowel Density Compiler
                  </h3>
                  <p className="text-[10px] text-zinc-500 mt-1 uppercase">Calculates character-to-vowel yields according to the formulas of prompt 1 and 2.</p>
                </div>
                <button 
                  onClick={() => setSampleText("Sovereign citizens sung ambient notes in infinite digital archives, mapping energy flows to local green microgrids.")}
                  className="px-2.5 py-1 text-[9px] text-teal-400 border border-teal-500/20 bg-teal-500/5 hover:bg-teal-500/10 cursor-pointer rounded uppercase font-bold"
                >
                  Load Sample
                </button>
              </div>

              <div>
                <label className="block text-[9px] text-zinc-500 uppercase tracking-widest mb-1.5">Input Text Corpus (e.g. Ingested Books, Poetry, or Articles):</label>
                <textarea 
                  value={sampleText}
                  onChange={e => setSampleText(e.target.value)}
                  className="w-full h-[150px] bg-zinc-950 border border-zinc-900 rounded-lg p-3 text-xs text-zinc-300 font-sans outline-none focus:border-emerald-500/45 resize-none shadow-inner"
                  placeholder="Enter literary text to calculate metrics..."
                />
              </div>

              {/* Dynamic Analysis Calculations */}
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                <div className="bg-black/30 border border-zinc-900 p-3 rounded-md">
                   <span className="text-[8px] text-zinc-500 font-bold uppercase">Total Char</span>
                   <p className="text-lg font-bold text-white mt-1">{analyzedMetrics.charCount}</p>
                </div>
                <div className="bg-black/30 border border-zinc-900 p-3 rounded-md">
                   <span className="text-[8px] text-zinc-500 font-bold uppercase">Total Vowels</span>
                   <p className="text-lg font-bold text-indigo-400 mt-1">{analyzedMetrics.vowelCount}</p>
                </div>
                <div className="bg-black/30 border border-zinc-900 p-3 rounded-md">
                   <span className="text-[8px] text-zinc-500 font-bold uppercase">Vowel Density</span>
                   <p className="text-lg font-bold text-teal-400 mt-1">{(analyzedMetrics.density * 100).toFixed(1)}%</p>
                </div>
                <div className="bg-black/30 border border-zinc-900 p-3 rounded-md">
                   <span className="text-[8px] text-zinc-500 font-bold uppercase">MINT_RATE_AEIOU</span>
                   <p className="text-lg font-bold text-emerald-400 mt-1">{(analyzedMetrics.mintRate).toFixed(3)}</p>
                </div>
                <div className="bg-black/30 border border-zinc-900 p-3 rounded-md col-span-2 md:col-span-1">
                   <span className="text-[8px] text-zinc-500 font-bold uppercase">LIT_MULTIPLIER</span>
                   <p className="text-lg font-bold text-purple-400 mt-1">{(analyzedMetrics.harmonyMultiplier).toFixed(3)}</p>
                </div>
              </div>

              {/* Real calculations explanation */}
              <div className="bg-zinc-950 p-3.5 rounded border border-zinc-900 leading-normal text-[10px] text-zinc-500">
                <span className="text-amber-500 font-black">FORMULA INTEGRITY COUPLING:</span><br />
                The system dynamically maps total swallowed characters vs total vowels to derive the exact <strong className="text-white">vowelDensity</strong>. Multiplied with the platform <code className="text-white">baseMint</code> factor of 2.0, the calculation produces an on-chain <code className="text-teal-400">AEIOU_YIELD_RATE</code> matching your mathematical model: any literary input is programmatically tokenized as a real, yield-bearing capital weight.
              </div>

            </div>
          </div>

          {/* Right panel: Yield modeling graphs representing logarithmic decay curves */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-[#0b0c10] border border-zinc-900 rounded-lg p-5 flex flex-col gap-4 shadow-xl">
               <div>
                  <h3 className="text-xs font-black text-white uppercase tracking-widest flex items-center gap-2">
                     <TrendingUp className="h-4 w-4 text-indigo-400" /> Poetic Reserve Capacity (Decay Curve Simulation)
                  </h3>
                  <p className="text-[10px] text-zinc-500 mt-1 uppercase">Modeling logarithmic emission parameters mapping to POETIC_RESERVE_CAP limits.</p>
               </div>

               <div className="h-[210px] w-full mt-2">
                 <ResponsiveContainer width="100%" height="100%">
                    <LineChart 
                      data={[
                        { cycle: rIdx => "100", emission: 1.0, reserveUsed: 10 },
                        { cycle: "500", emission: 0.85, reserveUsed: 25 },
                        { cycle: "1000", emission: 0.68, reserveUsed: 44 },
                        { cycle: "2500", emission: 0.52, reserveUsed: 62 },
                        { cycle: "5000", emission: 0.35, reserveUsed: 78 },
                        { cycle: "10000", emission: 0.22, reserveUsed: 92 },
                        { cycle: "20000", emission: 0.12, reserveUsed: 99.1 }
                      ]}
                      margin={{ top: 10, right: 10, left: -25, bottom: 0 }}
                    >
                      <XAxis dataKey="cycle" stroke="#52525b" fontSize={9} />
                      <YAxis stroke="#52525b" fontSize={9} />
                      <Tooltip contentStyle={{ backgroundColor: '#09090b', border: '1px solid #1f2937', fontSize: '11px' }} />
                      <Line type="monotone" dataKey="emission" stroke="#34d399" strokeWidth={2} name="Emission Rate" />
                      <Line type="monotone" dataKey="reserveUsed" stroke="#a855f7" strokeWidth={2} name="Reserve Pct Used" />
                    </LineChart>
                 </ResponsiveContainer>
               </div>

               <div className="flex flex-col gap-2 mt-1">
                 <div className="flex justify-between items-center text-[10px] font-mono border-b border-zinc-900 pb-1.5 text-zinc-400">
                    <span>Base Mint Setting:</span>
                    <span className="text-white font-bold">2.0 / cycle</span>
                 </div>
                 <div className="flex justify-between items-center text-[10px] font-mono border-b border-zinc-900 pb-1.5 text-zinc-400">
                    <span>Decay Epoch Factor (Alpha):</span>
                    <span className="text-white font-bold">0.024</span>
                 </div>
                 <div className="flex justify-between items-center text-[10px] font-mono text-zinc-400">
                    <span>Community Treasury Cut-off:</span>
                    <span className="text-emerald-500 font-bold">10% of Minted Sinks</span>
                 </div>
               </div>

            </div>
          </div>

        </div>
      )}

      {/* TAB C: 8-Level Stack (The beautiful baseline pipeline diagram) */}
      {activeTab === 'LEVELSTACK' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left panel: 8 Level graphical tower */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="bg-[#0b0c10] border border-zinc-900 rounded-lg p-5 flex flex-col relative overflow-hidden shadow-xl min-h-[500px]">
              <div className="flex justify-between items-center mb-4 border-b border-zinc-900 pb-3">
                <h3 className="text-xs font-black text-white uppercase tracking-widest flex items-center gap-2">
                   <Layers className="h-4 w-4 text-blue-500" /> The 8-Level Stack
                </h3>
                <button 
                  onClick={() => setIsRunningLevelPipe(!isRunningLevelPipe)}
                  className={`px-3 py-1 rounded text-[9px] font-black tracking-wider uppercase transition-colors flex items-center gap-1 border ${
                    isRunningLevelPipe
                      ? 'bg-amber-950/30 text-amber-500 border-amber-500/40 hover:bg-amber-900/30'
                      : 'bg-indigo-950/30 text-indigo-400 border-indigo-500/40 hover:bg-indigo-900/30'
                  }`}
                >
                  {isRunningLevelPipe ? <span className="h-1.5 w-1.5 bg-amber-500 rounded-full animate-ping" /> : null}
                  {isRunningLevelPipe ? 'Halt Loop' : 'Cycle Loop'}
                </button>
              </div>

              <div className="flex-1 flex flex-col justify-between py-2 relative">
                {/* Visual Connector Line */}
                <div className="absolute left-[23px] top-4 bottom-4 w-0.5 bg-zinc-800 z-0" />
                
                {LEVELS.map((lvl) => {
                  const Icon = lvl.icon;
                  const isActive = activeLevel === lvl.level;
                  return (
                    <div 
                      key={lvl.level}
                      className="relative z-10 flex items-center gap-4 cursor-pointer group"
                      onMouseEnter={() => !isRunningLevelPipe && setActiveLevel(lvl.level)}
                      onMouseLeave={() => !isRunningLevelPipe && setActiveLevel(null)}
                    >
                      <div className={`w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all duration-300 bg-[#0b0c10] ${
                        isActive ? `${lvl.border} ${lvl.bg} shadow-[0_0_10px_currentColor] ${lvl.color}` : 'border-zinc-800 text-zinc-600 group-hover:border-zinc-600 group-hover:text-zinc-400'
                      }`}>
                        <Icon className="h-4.5 w-4.5 text-inherit" />
                      </div>
                      
                      <div className={`flex-1 p-2 rounded border transition-all duration-300 ${
                        isActive ? `${lvl.bg} ${lvl.border}` : 'bg-zinc-950 border-zinc-900 group-hover:border-zinc-850'
                      }`}>
                        <div className="flex justify-between items-center mb-0.5">
                          <span className={`text-[8px] font-bold tracking-widest ${isActive ? lvl.color : 'text-zinc-500'}`}>
                            LEVEL {lvl.level}
                          </span>
                          <span className={`text-[9px] font-black px-1 py-0.2 rounded ${isActive ? `bg-black/50 ${lvl.color}` : 'bg-black text-zinc-500'}`}>
                            {lvl.zone}
                          </span>
                        </div>
                        <div className={`text-[10px] font-bold uppercase ${isActive ? 'text-white' : 'text-zinc-400'}`}>
                          {lvl.name}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right panel: Details stream */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="bg-[#0b0c10] border border-zinc-900 rounded-lg p-5 flex flex-col gap-4 shadow-xl justify-between h-full min-h-[500px]">
              
              {activeLevel ? (
                <div className="space-y-4">
                  {(() => {
                    const data = LEVELS.find(l => l.level === activeLevel);
                    if (!data) return null;
                    const Icon = data.icon;
                    return (
                      <div className="space-y-4">
                        <div className={`flex items-start justify-between p-4 rounded border ${data.bg} ${data.border}`}>
                          <div>
                            <div className={`text-[9px] font-bold tracking-widest mb-1 ${data.color}`}>
                              {data.zone} | LEVEL {data.level}
                            </div>
                            <h3 className="text-base font-black text-white uppercase">{data.name}</h3>
                            <p className="text-[11px] text-zinc-400 mt-2 uppercase max-w-md leading-relaxed">
                              {data.desc}
                            </p>
                          </div>
                          <Icon className={`h-10 w-10 ${data.color} opacity-80`} />
                        </div>

                        <div className="bg-black/40 border border-zinc-900 p-4 rounded-lg">
                          <h4 className="text-[9px] text-zinc-500 font-bold tracking-widest mb-2 uppercase flex items-center gap-1.5">
                            <Activity className="h-3 w-3 text-indigo-400" /> Real-World Pipeline Implementation
                          </h4>
                          <p className="text-[11px] text-zinc-300 uppercase leading-relaxed">
                            {activeLevel === 1 && "Ingests raw structured YouTube Data feeds using videos.list targeting global category IDs."}
                            {activeLevel === 2 && "Performs linguistic asset translation within Gemini API models, applying custom systemic constraints."}
                            {activeLevel === 3 && "Injects parsed structures into Vertex AI Vector search clusters for persistent semantic indexing."}
                            {activeLevel === 4 && "Resolves compliance parameters and triggers automatic block lists on malicious queries."}
                            {activeLevel === 5 && "Secures serverless cron intervals triggering periodic polling algorithms every 6 hours."}
                            {activeLevel === 6 && "Interactive visual user interfaces mapping the ingested channel data weights to recharts."}
                            {activeLevel === 7 && "High-level strategic forecasting metrics and organizational OKR monitoring."}
                            {activeLevel === 8 && "Synthesizes the entire 8-Level stack dynamically inside automated node runtimes."}
                          </p>
                        </div>

                        <div className="bg-zinc-950 border border-zinc-900 p-4 rounded-lg">
                          <h4 className="text-[9px] text-zinc-500 font-bold tracking-widest mb-2 uppercase">Platform Runtime Artifact</h4>
                          <code className="text-[10px] text-zinc-400 font-mono whitespace-pre-wrap leading-normal block">
                            {activeLevel === 1 ? `{
  "video_id": "yt_7a8d29b",
  "snippet": {"title": "MAEIOUR Paradigm Overview"},
  "metrics": {"views": 182049, "likes": 9812}
}` : `def compile_maeiour_stack(payload, context):
  # Resolving variables for Level 4 compliance
  strict_flag = context['ethics_audit_coherence']
  
  # Initiating AI translation pipeline
  result = ai.models.generate_content(
      model='gemini-2.5-flash',
      contents=f"Analyze and index: {payload}"
  )
  return result.text`}
                          </code>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center text-center p-12 border border-zinc-800/50 border-dashed rounded bg-black/30">
                  <Cpu className="h-12 w-12 text-zinc-700 mb-4 animate-pulse" />
                  <div className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">
                    Hover over a stack level or trigger the cycle loop above to explore pipeline details.
                  </div>
                </div>
              )}

              {/* Status Footer */}
              <div className="pt-4 border-t border-zinc-900/60 text-right mt-auto">
                 <span className="text-[10px] font-mono text-zinc-600 uppercase">Amalgamation Stack State: Stable Autopoietic Core</span>
              </div>

            </div>
          </div>

        </div>
      )}

    </div>
  );
}
