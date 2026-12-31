export const DISEASE_GUIDE_UPDATED = '2026-12-31'

export const TOMATO_DISEASES = [
  {
    slug: 'early-blight',
    name: 'Early Blight',
    fullName: 'Tomato Early Blight',
    scientificName: 'Alternaria solani',
    pathogenType: 'Fungal disease',
    severity: 'Medium',
    metaTitle: 'Tomato Early Blight: Symptoms, Causes & Prevention',
    metaDescription:
      'Learn how to spot tomato early blight (Alternaria solani) symptoms, what causes it, how to prevent spread, and when to verify treatment options.',
    summary:
      'A common fungal disease of tomato foliage that typically starts on older lower leaves with dark brown spots showing concentric rings.',
    overview:
      'Early blight is caused by the fungus Alternaria solani. It commonly appears on older, lower leaves first and can gradually move upward when warm, humid conditions persist. Identifying the concentric ring pattern early helps growers separate it from other foliar leaf spots and take timely cultural measures.',
    symptoms: [
      'Dark brown to black spots on older, lower leaves with visible concentric rings (often described as a target-like pattern).',
      'Yellowing tissue (chlorosis) forming a halo around leaf lesions.',
      'Leaves gradually drying out, turning brown, and dropping early, which can expose fruit to sunscald.',
      'Dark, slightly sunken lesions that may appear on stems, petioles, or near the stem end of fruits in severe cases.',
    ],
    causes: [
      'Infection by the fungal pathogen Alternaria solani, which can survive between seasons on infected crop debris and soil.',
      'Warm, humid weather combined with frequent rain, heavy dew, or prolonged leaf wetness.',
      'Overhead irrigation that splashes soil and fungal spores onto lower tomato leaves.',
      'Poor airflow from dense planting or insufficient pruning, as well as stressed plants with low vigor.',
    ],
    prevention: [
      'Rotate tomatoes away from tomatoes, potatoes, and other nightshade crops in subsequent seasons.',
      'Space and stake or trellis plants so air circulates freely through the canopy and leaves dry quickly.',
      'Water at the base of the plant (such as drip irrigation) instead of wetting foliage overhead.',
      'Apply mulch around the base of plants to reduce soil splashing onto lower leaves.',
      'Remove and dispose of heavily affected lower leaves and clear infected plant debris after harvest.',
    ],
    treatmentStatus: 'NEEDS VERIFICATION',
    treatmentNote:
      'NEEDS VERIFICATION: The management options below are general informational references only and do not include pesticide dosages. Consult a local agricultural extension officer, ICAR/university guidance, and the registered product label before applying any fungicide.',
    treatment: [
      'NEEDS VERIFICATION: Begin with sanitation by pruning severely infected lower leaves using clean tools and avoiding work in wet foliage to limit spore transfer.',
      'NEEDS VERIFICATION: Maintain balanced plant nutrition and consistent watering so healthy foliage continues to support developing fruit.',
      'NEEDS VERIFICATION: Where disease pressure is active, growers often evaluate protectant or targeted fungicides registered for tomato early blight in their region—always verify active ingredient eligibility, dosage, safety gear, and pre-harvest interval on the official product label.',
    ],
    faqs: [
      {
        q: 'How is early blight different from late blight on tomato leaves?',
        a: 'Early blight typically starts on older lower leaves with distinct dry, brown spots showing concentric rings. Late blight tends to produce irregular water-soaked lesions that expand rapidly in cool, wet weather, often with fuzzy pale growth on the leaf underside.',
      },
      {
        q: 'Does early blight stay in the soil after harvest?',
        a: 'Alternaria solani can survive on infected plant debris left in or on the soil. Clearing crop residue and rotating away from related crops reduces carryover risk.',
      },
      {
        q: 'Can AgriVision AI check my tomato leaf for early blight?',
        a: 'Yes. Upload a clear, well-lit photo of the affected leaf in the detector to receive an AI classification, confidence score, and reference details. Always confirm important management decisions with an agricultural specialist.',
      },
    ],
  },
  {
    slug: 'late-blight',
    name: 'Late Blight',
    fullName: 'Tomato Late Blight',
    scientificName: 'Phytophthora infestans',
    pathogenType: 'Oomycete (water mold) disease',
    severity: 'High',
    metaTitle: 'Tomato Late Blight: Symptoms, Causes & Prevention',
    metaDescription:
      'Recognize tomato late blight (Phytophthora infestans) symptoms, causes, and prevention steps, plus verification notes for treatment planning.',
    summary:
      'A fast-moving disease caused by Phytophthora infestans that produces water-soaked lesions on leaves and stems during cool, moist weather.',
    overview:
      'Late blight is caused by the oomycete Phytophthora infestans—not a true fungus, though it behaves similarly in wet weather. Because spores can travel long distances on wind and rain, late blight can progress rapidly when temperatures are cool and leaves stay wet.',
    symptoms: [
      'Irregular, pale green to dark brown water-soaked blotches on leaves that often expand quickly.',
      'White, fuzzy mold-like growth visible on the undersides of leaves, especially in humid or misty mornings.',
      'Dark brown or black lesions spreading along leaf petioles and main stems.',
      'Firm, greasy-looking brown patches developing on green or ripening tomato fruits.',
    ],
    causes: [
      'The water mold Phytophthora infestans, which thrives in cool, wet, and humid conditions.',
      'Windborne spores arriving from nearby infected tomato or potato crops or volunteer plants.',
      'Extended leaf wetness from rain, fog, heavy dew, or overhead watering.',
      'Dense canopies that trap humidity and slow down leaf drying.',
    ],
    prevention: [
      'Choose tomato varieties bred for improved tolerance or resistance to late blight when available locally.',
      'Space plants properly and prune lower growth to improve airflow and speed up drying after rain or dew.',
      'Water early in the day at soil level using drip or furrow irrigation rather than overhead sprinklers.',
      'Inspect plants frequently during cool, damp spells and monitor local agricultural disease advisories.',
      'Remove volunteer tomato and potato plants and promptly isolate suspected severely affected plants to protect neighboring beds.',
    ],
    treatmentStatus: 'NEEDS VERIFICATION',
    treatmentNote:
      'NEEDS VERIFICATION: The management options below are general informational references only and do not include pesticide dosages. Because late blight spreads quickly and fungicide resistance varies by region, verify any treatment plan with a local agricultural university, extension office, or registered product label.',
    treatment: [
      'NEEDS VERIFICATION: Remove and bag heavily infected leaves or whole plants so spores are not shaken onto healthy plants while clearing the plot.',
      'NEEDS VERIFICATION: Avoid composting late-blight-infected plant material; follow local guidance for safe disposal.',
      'NEEDS VERIFICATION: Preventive or curative chemical control options depend on local regulations and pathogen strain sensitivity. Confirm approved active ingredients, dosages, protective equipment, and harvest waiting periods with an authorized advisor and the current product label.',
    ],
    faqs: [
      {
        q: 'Why does late blight spread so quickly?',
        a: 'In cool, wet weather, Phytophthora infestans produces spores that spread easily via wind and rain splash, allowing new infections to appear within days across nearby plants.',
      },
      {
        q: 'Can late blight affect potatoes as well as tomatoes?',
        a: 'Yes. Phytophthora infestans infects both tomatoes and potatoes, so nearby infected potato foliage or volunteer tubers can serve as a source of spores.',
      },
      {
        q: 'Should I use a photo detector to confirm late blight?',
        a: 'You can use AgriVision AI as an initial screening aid on clear leaf photos. Because late blight is high-severity and can destroy plants rapidly, follow up promptly with your local agricultural extension service when it is suspected.',
      },
    ],
  },
  {
    slug: 'leaf-mold',
    name: 'Leaf Mold',
    fullName: 'Tomato Leaf Mold',
    scientificName: 'Passalora fulva',
    pathogenType: 'Fungal disease',
    severity: 'Medium',
    metaTitle: 'Tomato Leaf Mold: Symptoms, Causes & Prevention',
    metaDescription:
      'Spot tomato leaf mold (Passalora fulva) early with clear symptom descriptions, humidity causes, prevention tips, and verified-needed treatment notes.',
    summary:
      'A high-humidity fungal disease causing pale yellow blotches on upper leaf surfaces and velvety olive-green growth underneath.',
    overview:
      'Tomato leaf mold is caused by the fungus Passalora fulva (formerly Fulvia fulva). It is especially common in greenhouses, polyhouses, and shaded outdoor plantings where relative humidity remains high and airflow is limited.',
    symptoms: [
      'Pale green or yellowish blotches with indistinct edges on the upper surface of older leaves.',
      'Velvety olive-green to grayish-brown fungal growth directly beneath those spots on the lower leaf surface.',
      'Affected leaves curling, yellowing further, turning brown, and drying prematurely.',
      'Blossom or fruit damage in severe, prolonged outbreaks, though leaves are typically the primary site of infection.',
    ],
    causes: [
      'The fungus Passalora fulva, which survives on plant debris, greenhouse structures, and sometimes seed surfaces.',
      'Persistently high relative humidity and poor ventilation inside polyhouses, tunnels, or crowded field rows.',
      'Free moisture forming on leaves from condensation or evening overhead watering.',
      'Warm temperatures coupled with stagnant air inside dense plant foliage.',
    ],
    prevention: [
      'Prioritize ventilation and airflow in greenhouses and polyhouses using vents, side curtains, or circulation fans.',
      'Space plants appropriately and prune excess lower foliage to reduce trapped moisture inside the canopy.',
      'Water at the soil line in the morning so leaf surfaces stay dry overnight.',
      'Sanitize greenhouse benches, stakes, and tools between growing cycles and remove old crop residue thoroughly.',
      'Look for leaf-mold-resistant tomato hybrids when growing in humid regions or protected cultivation.',
    ],
    treatmentStatus: 'NEEDS VERIFICATION',
    treatmentNote:
      'NEEDS VERIFICATION: The management options below are general informational references only and do not include pesticide dosages. Always confirm approved fungicides, application limits, and waiting periods with local extension specialists and official product labels.',
    treatment: [
      'NEEDS VERIFICATION: Lower humidity first by improving ventilation, reducing overhead misting, and spacing foliage so lower leaf surfaces dry out.',
      'NEEDS VERIFICATION: Carefully remove heavily infected lower leaves without brushing healthy plants to reduce airborne spore spread.',
      'NEEDS VERIFICATION: If fungal pressure remains high, review registered fungicide options labeled specifically for tomato leaf mold with a qualified agricultural advisor, checking local resistance guidance, dosage, and safety requirements before use.',
    ],
    faqs: [
      {
        q: 'Why is leaf mold more common in greenhouses and polyhouses?',
        a: 'Enclosed growing spaces easily trap moisture from plant transpiration and irrigation. When humidity stays elevated and air does not circulate, Passalora fulva thrives on the undersides of tomato leaves.',
      },
      {
        q: 'How can I tell leaf mold apart from early blight?',
        a: 'Early blight forms dark brown spots with crisp concentric rings visible on the leaf surface. Leaf mold usually shows fuzzy yellow blotches on top paired with velvety olive-green growth on the underside.',
      },
      {
        q: 'Should I photograph the top or bottom of the leaf when scanning?',
        a: 'Include clear, focused photos in good daylight. If you notice spots on top and mold underneath, scanning the affected upper surface and inspecting the underside visually helps give a fuller picture.',
      },
    ],
  },
  {
    slug: 'yellow-leaf-curl-virus',
    name: 'Yellow Leaf Curl Virus',
    fullName: 'Tomato Yellow Leaf Curl Virus (TYLCV)',
    scientificName: 'Begomovirus (transmitted by Bemisia tabaci)',
    pathogenType: 'Viral disease',
    severity: 'High',
    metaTitle: 'Tomato Yellow Leaf Curl Virus: Symptoms & Control',
    metaDescription:
      'Understand Tomato Yellow Leaf Curl Virus (TYLCV) symptoms, whitefly spread, prevention steps, and treatment notes marked for verification.',
    summary:
      'A high-impact viral disease spread by whiteflies that causes upward leaf curling, yellowing margins, and stunted bushy plant growth.',
    overview:
      'Tomato Yellow Leaf Curl Virus (TYLCV) is transmitted by the silverleaf whitefly (Bemisia tabaci). Because viruses cannot be cured once inside a plant, early symptom recognition, clean transplants, and whitefly prevention are the foundation of management.',
    symptoms: [
      'Leaves curling sharply upward or inward, taking on a cupped or spoon-like shape.',
      'Yellowing along leaf margins and between veins, often beginning in younger upper leaves.',
      'New leaves growing smaller, thicker, and crinkled compared to healthy foliage.',
      'Stunted, bushy overall plant growth with shortened internodes and reduced flowering or fruit set.',
    ],
    causes: [
      'Infection by Tomato Yellow Leaf Curl Virus, transmitted from infected host plants to healthy tomatoes by feeding whiteflies (Bemisia tabaci).',
      'Hot, dry weather that favors rapid whitefly reproduction and movement between fields.',
      'Starting crops with seedlings already carrying the virus or grown near older infected plantings.',
      'Weeds and alternate host plants around field borders that harbor both whiteflies and the virus.',
    ],
    prevention: [
      'Use TYLCV-tolerant or resistant tomato varieties suited to your growing region.',
      'Source healthy, virus-free seedlings raised inside fine insect-proof netting.',
      'Install physical barriers such as insect-proof mesh in nurseries and protected cultivation, and monitor whitefly activity early with yellow sticky traps.',
      'Manage weeds around field edges and avoid planting new tomato crops right next to older infected fields.',
      'Rogue (carefully remove) newly infected young plants early so whiteflies cannot acquire and spread the virus further.',
    ],
    treatmentStatus: 'NEEDS VERIFICATION',
    treatmentNote:
      'NEEDS VERIFICATION: No chemical spray can cure a plant already infected with a virus. The management notes below are informational only and exclude pesticide dosages. Verify all whitefly management products and local regulations with an agricultural extension officer and the official product label.',
    treatment: [
      'NEEDS VERIFICATION: There is no direct cure for TYLCV inside infected plants; remove and bag severely symptomatic plants early to limit whitefly transmission to healthy rows.',
      'NEEDS VERIFICATION: Focus management on controlling the whitefly vector using integrated pest management (IPM) steps such as insect netting, sanitation, weed removal, and monitoring.',
      'NEEDS VERIFICATION: If insecticides or botanical sprays are considered for whitefly management, consult local agricultural guidance to choose registered, resistance-safe options and always verify exact dosage, pollinator precautions, and pre-harvest intervals on the product label.',
    ],
    faqs: [
      {
        q: 'Can fungicides cure Tomato Yellow Leaf Curl Virus?',
        a: 'No. TYLCV is a virus, not a fungus, so fungicides have no effect on it. Management relies on resistant varieties, virus-free seedlings, removing infected plants early, and reducing whitefly vectors.',
      },
      {
        q: 'How does TYLCV spread from plant to plant?',
        a: 'It is transmitted primarily by whiteflies (Bemisia tabaci) feeding on infected plants and then moving to healthy tomato plants. It is generally not spread by casual pruning touch alone.',
      },
      {
        q: 'Why do healthy young leaves still matter after a plant looks curled?',
        a: 'If only a few young plants show severe curling early in the season, removing them quickly helps protect the rest of the crop by cutting down the virus source available to whiteflies.',
      },
    ],
  },
]

export function getDiseaseBySlug(slug) {
  return TOMATO_DISEASES.find((d) => d.slug === slug) || null
}

export function getRelatedDiseases(slug) {
  return TOMATO_DISEASES.filter((d) => d.slug !== slug)
}
