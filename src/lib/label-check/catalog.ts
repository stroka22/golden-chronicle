import { barcodeLookupKeys } from "./barcode";
import type { CatalogProduct, SamplePreset } from "./types";

const CHECKED = "2026-12";

export const catalogProducts: CatalogProduct[] = [
  {
    id: "pro-plan-shredded-chicken-rice",
    brand: "Purina Pro Plan",
    name: "Shredded Blend Chicken & Rice Formula",
    kind: "food",
    barcodes: [],
    ingredients:
      "Chicken, rice, whole grain wheat, poultry by-product meal, whole grain corn, soybean meal, beef fat preserved with mixed-tocopherols, corn protein meal, dried egg product, natural flavor, dried beet pulp, glycerin, mono and dicalcium phosphate, wheat bran, calcium carbonate, fish meal, salt, soybean oil, potassium chloride, zinc proteinate, ferrous sulfate, manganese proteinate, copper proteinate, calcium iodate, sodium selenite, Vitamin E supplement, niacin, thiamine mononitrate, calcium pantothenate, Vitamin A supplement, riboflavin supplement, Vitamin B-12 supplement, pyridoxine hydrochloride, folic acid, menadione sodium bisulfite complex, biotin, Vitamin D-3 supplement, choline chloride, dried Bacillus coagulans fermentation product, L-ascorbyl-2-polyphosphate, L-Lysine monohydrochloride, garlic oil.",
    aafco:
      "Animal feeding tests using AAFCO procedures substantiate that Pro Plan Shredded Blend Chicken & Rice Formula provides complete and balanced nutrition for maintenance of adult dogs.",
    sourceUrl: "https://shop.purina.com/canine-pro-plan-savor-shredded-blend-chicken-rice-formula-adult",
    sourceLabel: "Purina product page and label deck",
    checked: CHECKED,
  },
  {
    id: "pro-plan-large-breed-puppy",
    brand: "Purina Pro Plan",
    name: "Puppy Large Breed Chicken & Rice Formula",
    kind: "food",
    barcodes: [],
    ingredients:
      "Chicken, rice, corn protein meal, whole grain corn, poultry by-product meal, whole grain wheat, beef fat preserved with mixed-tocopherols, pea fiber, dried egg product, fish meal, natural flavor, fish oil, soybean oil, mono and dicalcium phosphate, salt, potassium chloride, potassium citrate, L-Lysine monohydrochloride, choline chloride, zinc sulfate, ferrous sulfate, manganese sulfate, copper sulfate, calcium iodate, sodium selenite, Vitamin E supplement, niacin, Vitamin A supplement, calcium pantothenate, thiamine mononitrate, Vitamin B-12 supplement, riboflavin supplement, pyridoxine hydrochloride, folic acid, menadione sodium bisulfite complex, Vitamin D-3 supplement, biotin, calcium carbonate, garlic oil.",
    aafco:
      "Animal feeding tests using AAFCO procedures substantiate that Pro Plan Puppy Large Breed Chicken & Rice Formula provides complete and balanced nutrition for all life stages, including growth of large sized dogs (70 lb. or more as an adult).",
    sourceUrl:
      "https://live.purina.com/sites/default/files/product-label-deck-file/2024-12/4457_o445723_pro_plan_puppy_large_breed_formula_chicken_rice_formula_dog_food_163.pdf",
    sourceLabel: "Purina label deck PDF",
    checked: CHECKED,
  },
  {
    id: "hills-adult-large-breed",
    brand: "Hill's Science Diet",
    name: "Adult Large Breed Chicken & Barley Recipe",
    kind: "food",
    barcodes: [],
    ingredients:
      "Chicken, Cracked Pearled Barley, Brown Rice, Brewers Rice, Whole Grain Wheat, Whole Grain Corn, Corn Protein Meal, Chicken Meal, Chicken Fat, Chicken Liver Flavor, Soybean Meal, Dried Beet Pulp, Soybean Oil, Lactic Acid, Flaxseed, Pork Liver Flavor, Potassium Chloride, Iodized Salt, Whole Grain Oats, Fructooligosaccharides (FOS), Choline Chloride, Calcium Carbonate, vitamins, Taurine, minerals, Mixed Tocopherols for freshness, Natural Flavors, Beta-Carotene.",
    aafco:
      "Animal feeding tests using AAFCO procedures substantiate that Hill's Science Diet Adult Large Breed Chicken & Barley Recipe Dog Food provides complete and balanced nutrition for maintenance of adult dogs.",
    sourceUrl: "https://www.hillspet.com/dog-food/science-diet-adult-large-breed-dry",
    sourceLabel: "Hill's Pet Nutrition product page",
    checked: CHECKED,
  },
  {
    id: "hills-puppy-large-breed",
    brand: "Hill's Science Diet",
    name: "Puppy Large Breed Chicken & Brown Rice Recipe",
    kind: "food",
    barcodes: [],
    ingredients:
      "Chicken, Brown Rice, Whole Grain Oats, Chicken Meal, Cracked Pearled Barley, Chicken Fat, Pea Protein, Brewers Rice, Whole Grain Wheat, Soybean Meal, Whole Grain Corn, Chicken Liver Flavor, Ground Pecan Shells, Lactic Acid, Pork Liver Flavor, Dicalcium Phosphate, Flaxseed, Dried Beet Pulp, Iodized Salt, Dried Citrus Pulp, Marine Microalgae Oil, Potassium Chloride, Choline Chloride, Pressed Cranberries, Calcium Carbonate, vitamins, DL-Methionine, L-Threonine, Taurine, minerals, L-Tryptophan, Mixed Tocopherols for freshness, Natural Flavors, L-Carnitine, Beta-Carotene.",
    aafco:
      "Animal feeding tests using AAFCO procedures substantiate that Hill's Science Diet Puppy Large Breed Chicken & Brown Rice Recipe Dog Food provides complete and balanced nutrition for growing puppies.",
    sourceUrl: "https://www.hillspet.com/dog-food/science-diet-puppy-large-breed-dry",
    sourceLabel: "Hill's Pet Nutrition product page",
    checked: CHECKED,
  },
  {
    id: "royal-canin-golden-adult",
    brand: "Royal Canin",
    name: "Golden Retriever Adult",
    kind: "food",
    barcodes: [],
    ingredients:
      "Corn, chicken by-product meal, wheat, oat groats, brewers rice, corn protein meal, chicken fat, natural flavors, pea fiber, dried plain beet pulp, wheat gluten, fish oil, vegetable oil, sodium aluminosilicate, salt, calcium carbonate, potassium chloride, monocalcium phosphate, powdered psyllium seed husk, vitamins, fructooligosaccharides, L-lysine, choline chloride, L-carnitine, rosemary extract, preserved with mixed tocopherols and citric acid, taurine, DL-methionine, glucosamine hydrochloride, trace minerals, marigold extract, magnesium oxide, chondroitin sulfate.",
    aafco:
      "GOLDEN RETRIEVER ADULT is formulated to meet the nutritional levels established by the AAFCO Dog Food Nutrient Profiles for maintenance.",
    sourceUrl: "https://www.royalcanin.com/us/dogs/products/retail-products/golden-retriever-adult-3970",
    sourceLabel: "Royal Canin US product page",
    checked: CHECKED,
  },
  {
    id: "royal-canin-golden-puppy",
    brand: "Royal Canin",
    name: "Golden Retriever Puppy",
    kind: "food",
    barcodes: [],
    ingredients:
      "Chicken by-product meal, corn, chicken fat, wheat, brewers rice, wheat gluten, brown rice, pea fiber, chicken meal, natural flavors, brewers rice flour, corn protein meal, dried plain beet pulp, vegetable oil, sodium aluminosilicate, potassium chloride, marine microalgae oil, monocalcium phosphate, powdered psyllium seed husk, calcium carbonate, vitamins, fructooligosaccharides, sodium tripolyphosphate, yeast extract, salt, choline chloride, rosemary extract, preserved with mixed tocopherols and citric acid, fish oil, taurine, glucosamine hydrochloride, trace minerals, marigold extract, Yucca schidigera extract, L-carnitine, L-threonine, carotene, chondroitin sulfate.",
    aafco:
      "GOLDEN RETRIEVER Puppy is formulated to meet the nutritional levels established by the AAFCO Dog Food Nutrient Profiles for growth including growth of large size dogs (70 lb. or more as an adult).",
    sourceUrl: "https://www.royalcanin.com/us/dogs/products/retail-products/golden-retriever-puppy-3979",
    sourceLabel: "Royal Canin US product page",
    checked: CHECKED,
  },
  {
    id: "blue-buffalo-lpf-adult-chicken",
    brand: "Blue Buffalo",
    name: "Life Protection Formula Adult Chicken & Brown Rice",
    kind: "food",
    barcodes: [],
    ingredients:
      "Deboned Chicken, Chicken Meal, Brown Rice, Oatmeal, Barley, Peas, Chicken Fat (preserved with Mixed Tocopherols), Dried Tomato Pomace, Natural Flavor, Flaxseed (source of Omega 3 & 6 Fatty Acids), Dried Yeast, Salt, Direct Dehydrated Alfalfa Pellets, Potassium Chloride, Dried Chicory Root, Alfalfa Nutrient Concentrate, Calcium Carbonate, Choline Chloride, L-Threonine, DL-Methionine, preserved with Mixed Tocopherols, Dried Sweet Potatoes, Carrots, Taurine, Zinc Amino Acid Chelate, Zinc Sulfate, Vegetable Juice for color, Ferrous Sulfate, Vitamin E Supplement, Iron Amino Acid Chelate, Glucosamine Hydrochloride, Blueberries, Cranberries, Barley Grass, Parsley, Turmeric, Dried Kelp, Yucca Schidigera Extract, vitamins, minerals, Oil of Rosemary.",
    aafco:
      "Blue Buffalo Life Protection Formula Chicken and Brown Rice Recipe Food for Adult Dogs is formulated to meet the nutritional levels established by the AAFCO Dog Food Nutrient Profiles for maintenance.",
    sourceUrl: "https://www.bluebuffalo.com/dry-dog-food/life-protection-formula/chicken-brown-rice-recipe/",
    sourceLabel: "Blue Buffalo product page",
    checked: CHECKED,
  },
  {
    id: "fromm-gold-adult",
    brand: "Fromm",
    name: "Gold Adult",
    kind: "food",
    barcodes: [],
    ingredients:
      "Chicken, Chicken Meal, Chicken Broth, Oatmeal, Pearled Barley, Brown Rice, Chicken Fat (preserved with mixed tocopherols), Menhaden Fish Meal, Dried Tomato Pomace, Whole Oats, White Rice, Dried Egg Product, Whole Barley, Chicken Liver, Potatoes, Dried Yeast, Cheese, Flaxseed, Salmon Oil (preserved with mixed tocopherols), Salt, Carrots, Duck, Lamb, Sweet Potatoes, Celery, Alfalfa Meal, Monocalcium Phosphate, Vitamins, Chicory Root Extract, Minerals, Sorbic Acid, Yucca Schidigera Extract, L-Tryptophan, Taurine, DL-Methionine, Sodium Selenite, dried Lactobacillus fermentation products.",
    aafco:
      "Fromm Family Adult Gold Food for Dogs is formulated to meet the nutritional levels established by the AAFCO Dog Food Nutrient Profiles for growth and maintenance, including growth of large size dogs (70 lb. or more as an adult).",
    sourceUrl: "https://frommfamily.com/fromm-family-adult-gold-food-for-dogs",
    sourceLabel: "Fromm Family Pet Food product page",
    checked: CHECKED,
  },
  {
    id: "fromm-gold-large-breed-adult",
    brand: "Fromm",
    name: "Gold Large Breed Adult",
    kind: "food",
    barcodes: [],
    ingredients:
      "Chicken, Chicken Meal, Chicken Broth, Oatmeal, Pearled Barley, Brown Rice, White Rice, Dried Tomato Pomace, Whole Oats, Whole Barley, Menhaden Fish Meal, Chicken Liver, Dried Egg Product, Chicken Fat (preserved with mixed tocopherols), Potatoes, Cheese, Flaxseed, Salmon Oil (preserved with mixed tocopherols), Dried Yeast, Carrots, Salt, Duck, Lamb, Sweet Potatoes, Celery, Alfalfa Meal, Vitamins, Minerals, Taurine, probiotics.",
    aafco:
      "Fromm Family Large Breed Adult Gold Food for Dogs is formulated to meet the nutritional levels established by the AAFCO Dog Food Nutrient Profiles for growth and maintenance, including growth of large size dogs (70 lb. or more as an adult).",
    sourceUrl: "https://frommfamily.com/fromm-family-large-breed-adult-gold-food-for-dogs",
    sourceLabel: "Fromm Family Pet Food product page",
    checked: CHECKED,
  },
  {
    id: "orijen-original",
    brand: "Orijen",
    name: "Original",
    kind: "food",
    barcodes: [],
    ingredients:
      "Deboned chicken, deboned turkey, yellowtail flounder, whole eggs, whole atlantic mackerel, chicken liver, turkey liver, chicken heart, turkey heart, whole atlantic herring, dehydrated chicken, dehydrated turkey, dehydrated mackerel, dehydrated chicken liver, dehydrated turkey liver, whole green peas, whole navy beans, red lentils, chicken necks, chicken kidney, pinto beans, chickpeas, green lentils, lentil fiber, chicken fat, natural chicken flavor, herring oil, ground chicken bone, chicken cartilage, turkey cartilage, dried kelp, freeze-dried chicken liver, freeze-dried turkey liver, whole pumpkin, whole butternut squash, kale, spinach, mustard greens, collard greens, turnip greens, whole carrots, apples, pears, pumpkin seeds, sunflower seeds, zinc proteinate, mixed tocopherols, chicory root, turmeric, sarsaparilla root, althea root, rosehips, juniper berries, dried Lactobacillus fermentation products.",
    sourceUrl: "https://www.tractorsupply.com/tsc/product/orijen-original-dry-dog-food-25-lb",
    sourceLabel: "Tractor Supply listing of the US Orijen Original bag",
    checked: CHECKED,
  },
  {
    id: "taste-of-the-wild-pacific-stream",
    brand: "Taste of the Wild",
    name: "Pacific Stream Canine Recipe with Smoke-Flavored Salmon",
    kind: "food",
    barcodes: [],
    ingredients:
      "Salmon, Fish Meal, Sweet Potatoes, Peas, Pea Flour, Lentils, Canola Oil (preserved with mixed tocopherols), Salmon Meal, Smoke-Flavored Salmon, Natural Flavor, Dried Tomato Pomace, Salt, DL-Methionine, Choline Chloride, Taurine, Dried Chicory Root, Tomatoes, Blueberries, Raspberries, Yucca Schidigera Extract, dried probiotic fermentation products, vitamins, minerals.",
    aafco:
      "Taste of the Wild Pacific Stream Canine Recipe is formulated to meet the nutritional levels established by the AAFCO Dog Food Nutrient Profiles for maintenance.",
    sourceUrl: "https://www.tasteofthewildpetfood.com/dog/grain-free/pacific-stream-with-smoke-flavored-salmon/",
    sourceLabel: "Taste of the Wild product page",
    checked: CHECKED,
  },
  {
    id: "merrick-grain-free-chicken",
    brand: "Merrick",
    name: "Grain Free Real Chicken + Sweet Potato",
    kind: "food",
    barcodes: [],
    ingredients:
      "Deboned Chicken, Chicken Meal, Turkey Meal, Sweet Potatoes, Potatoes, Peas, Chicken Fat, Natural Flavor, Flaxseed, Dried Yeast, Potassium Chloride, Salt, Choline Chloride, Apples, Blueberries, Minerals, DL-Methionine, Taurine, Vitamins, Mixed Tocopherols for freshness.",
    aafco:
      "Merrick Grain Free Real Chicken + Sweet Potato Recipe Dog Food is formulated to meet the nutritional levels established by the AAFCO Dog Food Nutrient Profiles for maintenance of adult dogs.",
    sourceUrl: "https://www.merrickpetcare.com/dog/shop/grain-free-chicken-sweet-potato-dry-dog-food",
    sourceLabel: "Merrick Pet Care product page and 2026 label PDF",
    checked: CHECKED,
  },
  {
    id: "purina-one-chicken-rice",
    brand: "Purina ONE",
    name: "Chicken & Rice Formula",
    kind: "food",
    barcodes: [],
    ingredients:
      "Chicken, Rice, Corn Protein Meal, Whole Grain Corn, Chicken By-Product Meal, Whole Grain Wheat, Beef Fat Preserved With Mixed-Tocopherols, Soybean Meal, Natural Flavors, Glycerin, Calcium Carbonate, Mono And Dicalcium Phosphate, Dried Chicory Root, Salt, Potassium Chloride, Carrots (Dried), Peas (Dried), Choline Chloride, vitamins, minerals, DL-Methionine, L-Lysine Monohydrochloride.",
    sourceUrl: "https://www.purina.com/dogs/shop/purina-one-chicken-rice-dry-dog-food",
    sourceLabel: "Purina product page",
    checked: CHECKED,
  },
  {
    id: "pedigree-adult-complete",
    brand: "Pedigree",
    name: "Complete Nutrition Adult Roasted Chicken, Rice & Vegetable Flavor",
    kind: "food",
    barcodes: [],
    ingredients:
      "Whole Grain Corn, Meat and Bone Meal, Soybean Meal, Animal Fat (Preserved with BHA and Citric Acid), Whole Grain Wheat, Corn Protein Meal, Natural Flavor (Source of Roasted Chicken Flavor), Dried Plain Beet Pulp, Salt, Potassium Chloride, Choline Chloride, DL-Methionine, Calcium Carbonate, Dried Peas, Minerals, Vitamins, L-Tryptophan, Dried Carrots, BHT, BHA, Red 40, Yellow 5, Yellow 6, Blue 2, Citric Acid.",
    sourceUrl:
      "https://www.tractorsupply.com/tsc/product/pedigree-complete-nutrition-adult-dry-dog-food-roasted-chicken-rice-vegetable-flavor-dog-kibble-44-lb-10249512",
    sourceLabel: "Tractor Supply listing of the current Pedigree bag",
    checked: CHECKED,
  },
  {
    id: "iams-large-breed-adult",
    brand: "IAMS",
    name: "Proactive Health Large Breed Adult Chicken & Whole Grain",
    kind: "food",
    barcodes: ["00019014044191"],
    ingredients:
      "Chicken, Ground Barley, Ground Whole Grain Corn, Chicken By-Product Meal (source of Glucosamine and Chondroitin Sulfate), Ground Whole Grain Sorghum, Soybean Meal, Dried Plain Beet Pulp, Natural Flavor, Brewers Dried Yeast, Dried Egg Product, Chicken Fat (preserved with Mixed Tocopherols), Flaxseed, Peas, Caramel Color, DL-Methionine, Potassium Chloride, Fructooligosaccharides, Choline Chloride, Dicalcium Phosphate, Carrots, Mixed Tocopherol, Citric Acid, Vitamins, Minerals, Rosemary Extract.",
    sourceUrl: "https://www.bjs.com/product/iams-proactive-health-adult-large-breed-dry-dog-food-50-lbs/3000000000000182181/",
    sourceLabel: "BJ's Wholesale Club listing with UPC",
    checked: CHECKED,
  },
  {
    id: "kirkland-natures-domain-salmon",
    brand: "Kirkland Signature",
    name: "Nature's Domain Salmon & Sweet Potato",
    kind: "food",
    barcodes: [],
    ingredients:
      "Salmon, Salmon Meal, Sweet Potatoes, Potatoes, Peas, Fish Meal, Canola Oil (preserved with mixed tocopherols), Pea Flour, Dried Beet Pulp, Natural Flavor, Flaxseed, Salmon Oil, Salt, minerals, DL-Methionine, Dicalcium Phosphate, vitamins, Choline Chloride, Taurine, Blueberries, Raspberries, Tomatoes, Dried Chicory Root, Yucca Schidigera Extract, dried probiotic fermentation products.",
    sourceUrl: "https://www.costco.com/p/-/kirkland-signature-natures-domain-salmon-and-sweet-potato-formula-dog-food-25-lbs/4000399020",
    sourceLabel: "Costco product listing and published ingredient panel",
    checked: CHECKED,
  },
  {
    id: "wellness-complete-health-chicken-oatmeal",
    brand: "Wellness",
    name: "Complete Health Adult Deboned Chicken & Oatmeal",
    kind: "food",
    barcodes: [],
    ingredients:
      "Deboned Chicken, Chicken Meal (source of Glucosamine and Chondroitin Sulfate), Oatmeal, Barley, Brown Rice, Peas, Dried Plain Beet Pulp, Chicken Fat, Flaxseed, Natural Flavor, Dried Chicory Root, Potassium Chloride, Choline Chloride, Taurine, Spinach, Broccoli, Vitamin E Supplement, Carrots, Parsley, Apples, Blueberries, Kale, Mixed Tocopherols, vitamins, minerals, Yucca Schidigera Extract, dried probiotic fermentation products, Rosemary Extract, Green Tea Extract, Spearmint Extract.",
    sourceUrl: "https://www.wellnesspetfood.com/wp-content/uploads/2025/12/WLN_Nutrition_Guide_2025_REDUCED.pdf",
    sourceLabel: "Wellness 2025 nutrition guide",
    checked: CHECKED,
  },
  {
    id: "wellness-complete-health-large-breed",
    brand: "Wellness",
    name: "Complete Health Large Breed Deboned Chicken & Brown Rice",
    kind: "food",
    barcodes: [],
    ingredients:
      "Deboned Chicken, Chicken Meal (source of Glucosamine and Chondroitin Sulfate), Brown Rice, Barley, Peas, Oatmeal, Oats, Dried Plain Beet Pulp, Chicken Fat, Salmon Meal, Natural Flavor, Flaxseed, Dried Chicory Root, Choline Chloride, Spinach, Broccoli, Vitamin E Supplement, Carrots, Parsley, Taurine, Apples, Blueberries, Kale, Mixed Tocopherols, Calcium Carbonate, vitamins, minerals, dried probiotic fermentation products, Rosemary Extract, Green Tea Extract, Spearmint Extract.",
    aafco:
      "Wellness Complete Health Large Breed Adult Deboned Chicken & Brown Rice Recipe is formulated to meet the nutritional levels established by the AAFCO Dog Food Nutrient Profiles for maintenance.",
    sourceUrl: "https://www.wellnesspetfood.com/wp-content/uploads/2025/12/WLN_Nutrition_Guide_2025_REDUCED.pdf",
    sourceLabel: "Wellness 2025 nutrition guide",
    checked: CHECKED,
  },
  {
    id: "diamond-naturals-chicken-rice",
    brand: "Diamond Naturals",
    name: "All Life Stages Chicken & Rice",
    kind: "food",
    barcodes: [],
    ingredients:
      "Chicken, chicken meal, whole grain brown rice, cracked pearled barley, white rice, dried yeast, chicken fat (preserved with mixed tocopherols), dried egg product, dried plain beet pulp, natural flavor, flaxseed, grain sorghum, dicalcium phosphate, potassium chloride, salt, DL-Methionine, marine microalgae oil (a source of DHA), choline chloride, coconut, dried chicory root, vitamin E supplement, chia seed, zinc proteinate, zinc sulfate, quinoa, blueberries, oranges, carrots, yucca schidigera extract, pumpkin, iron proteinate, ferrous sulfate, dried kelp, niacin, kale, papaya, vitamins, minerals, dried probiotic fermentation products.",
    aafco:
      "Diamond Naturals All Life Stages Dog Chicken & Rice Formula is formulated to meet the nutritional levels established by the AAFCO Dog Food Nutrient Profiles for All Life Stages including growth of large size dogs (70 lb. or more as an adult).",
    sourceUrl: "https://www.diamondpet.com/dog/diamond-naturals/all-life-stages-dog-chicken-rice/",
    sourceLabel: "Diamond Pet Foods product page",
    checked: CHECKED,
  },
  {
    id: "wellness-puppy-chicken-oatmeal-salmon",
    brand: "Wellness",
    name: "Complete Health Puppy Deboned Chicken, Oatmeal & Salmon Meal",
    kind: "food",
    barcodes: [],
    ingredients:
      "Deboned Chicken, Chicken Meal, Oatmeal, Barley, Peas, Chicken Fat, Dried Plain Beet Pulp, Salmon Meal, Flaxseed, Salmon Oil, Natural Flavor, Salt, Dried Chicory Root, Potassium Chloride, Choline Chloride, Spinach, Broccoli, Vitamin E Supplement, Carrots, Parsley, Apples, Blueberries, Kale, Mixed Tocopherols, Taurine, vitamins, minerals, dried probiotic fermentation products, Rosemary Extract, Green Tea Extract, Spearmint Extract.",
    sourceUrl: "https://www.wellnesspetfood.com/wp-content/uploads/2025/12/WLN_Nutrition_Guide_2025_REDUCED.pdf",
    sourceLabel: "Wellness 2025 nutrition guide",
    checked: CHECKED,
  },
  {
    id: "greenies-original-regular",
    brand: "Greenies",
    name: "Original Regular Dental Treats",
    kind: "treat",
    barcodes: [],
    ingredients:
      "Wheat Flour, Glycerin, Wheat Gluten, Gelatin, Water, Powdered Cellulose, Lecithin, Natural Poultry Flavor, Dicalcium Phosphate, Calcium Carbonate, Potassium Chloride, Choline Chloride, Minerals, Fruit Juice Color, Vitamins, Turmeric Color.",
    aafco: "This product is intended for intermittent or supplemental feeding only.",
    sourceUrl: "https://www.greenies.com/products/greenies-original-regular-natural-dog-dental-care-chews-oral-health-dog-treats-27-oz-pack-27-treats",
    sourceLabel: "Greenies product page",
    checked: CHECKED,
  },
  {
    id: "milk-bone-original",
    brand: "Milk-Bone",
    name: "Original Biscuits",
    kind: "treat",
    barcodes: ["00079100514106"],
    ingredients:
      "Ground Whole Wheat, Wheat Flour, Meat And Bone Meal, Beef Fat (Preserved With Mixed Tocopherols And Bha/BHT), Salt, Dicalcium Phosphate, Milk, Calcium Carbonate, Sodium Metabisulfite, Minerals, Brewers Dried Yeast, Vitamins, Natural Flavor, Bha, Rosemary Extract.",
    sourceUrl: "https://www.milkbone.com/dog-treats/biscuits/original-biscuits-medium",
    sourceLabel: "Milk-Bone product page",
    checked: CHECKED,
  },
  {
    id: "zukes-mini-naturals-chicken",
    brand: "Zuke's",
    name: "Mini Naturals Chicken Recipe",
    kind: "treat",
    barcodes: [],
    ingredients:
      "Chicken, rice, oats, glycerin, potatoes, cane sugar, malted barley flour, potato protein, salt, dried cultured whey, citric acid, natural flavor, cherries, vinegar, turmeric spice, Vitamin E supplement, zinc proteinate, mixed tocopherols for freshness.",
    sourceUrl: "https://www.zukes.com/dog-treats-and-chews/mini-naturals/chicken-recipe",
    sourceLabel: "Zuke's product page",
    checked: CHECKED,
  },
  {
    id: "beggin-strips-bacon",
    brand: "Beggin'",
    name: "Strips Bacon Flavor",
    kind: "treat",
    barcodes: ["0038100496218"],
    ingredients:
      "Pork, barley, oat meal, brewers rice, soybean meal, ground whole wheat, glycerin, sugar, corn gluten meal, wheat flour, wheat gluten, water, ground yellow corn, bacon, soy protein concentrate, salt, phosphoric acid, natural flavor, sorbic acid, bacon fat (preserved with BHA and citric acid), natural smoke flavor, calcium propionate, Red 40, Yellow 5, Blue 1, Yellow 6.",
    sourceUrl: "https://www.purina.com/sites/default/files/products/files/4005-U_BGStrps_D_T_BcnFlvr_rlbcn.pdf",
    sourceLabel: "Purina Beggin' Strips label PDF",
    checked: CHECKED,
  },
  {
    id: "pup-peroni-original-beef",
    brand: "Pup-Peroni",
    name: "Original Beef Recipe",
    kind: "treat",
    barcodes: [],
    ingredients:
      "Beef, Soy Grits, Beef Lung, Sugar, Beef Liver, Vegetable Glycerin, Salt, Propylene Glycol, Potassium Sorbate, Added Color, Natural Smoke Flavor, Citric Acid, BHA.",
    sourceUrl: "https://www.pupperoni.com/soft-dog-treats/original-beef",
    sourceLabel: "Pup-Peroni product page",
    checked: CHECKED,
  },
  {
    id: "blue-health-bars-pumpkin",
    brand: "Blue Buffalo",
    name: "Health Bars Pumpkin & Cinnamon",
    kind: "treat",
    barcodes: [],
    ingredients:
      "Barley, Oatmeal, Rye, Cane Molasses, Pumpkin, Flaxseed (source of Omega 3 Fatty Acids), Oat Fiber, Carrots, Salt, Calcium Carbonate, Cinnamon, Canola Oil, Natural Flavor, L-Ascorbyl-2-Polyphosphate, preserved with Mixed Tocopherols, Oil of Rosemary, Vitamin E Supplement.",
    sourceUrl: "https://www.bluebuffalo.com/dog-treats/blue/health-bars-pumpkin-cinnamon/",
    sourceLabel: "Blue Buffalo product page and published ingredient panel",
    checked: CHECKED,
  },
  {
    id: "wellness-soft-puppy-bites",
    brand: "Wellness",
    name: "Soft Puppy Bites Lamb & Salmon",
    kind: "treat",
    barcodes: [],
    ingredients:
      "Lamb, Salmon, Chickpeas, Ground Potatoes, Vegetable Glycerin, Guar Gum, Carrots, Cane Molasses, Salt, Natural Smoke Flavor, Blueberries, Garlic Powder, Flaxseed, Phosphoric Acid, Sweet Potatoes, Apples, Sorbic Acid, Mixed Tocopherols, Rosemary Extract, Green Tea Extract, Spearmint Extract.",
    aafco: "Wellness Puppy Bites Lamb & Salmon Recipe Puppy Treats are intended for intermittent or supplemental feeding only.",
    sourceUrl: "https://www.tractorsupply.com/tsc/product/wellness-soft-puppy-bites-lamb-salmon-dog-treats-8-oz-bag-2514642",
    sourceLabel: "Tractor Supply listing",
    checked: CHECKED,
  },
  {
    id: "fruitables-skinny-minis",
    brand: "Fruitables",
    name: "Skinny Minis Pumpkin & Mango",
    kind: "treat",
    barcodes: [],
    ingredients:
      "Pumpkin, Chickpeas, Peas, Vegetable Glycerin, Tapioca Starch, Flaxseed Meal, Honey, Sunflower Oil, Pork Stock, Citric Acid, Mango, Vinegar, Natural Mango Flavor, Cinnamon, Salt, Mixed Tocopherols, Rosemary Extract, Green Tea Extract, Spearmint Extract.",
    aafco: "This product is intended for intermittent or supplemental feeding only.",
    sourceUrl: "https://www.basspro.com/p/fruitables-skinny-minis-pumpkin-mango-dog-treats",
    sourceLabel: "Bass Pro Shops listing of the current bag",
    checked: CHECKED,
  },
  {
    id: "charlee-bear-liver",
    brand: "Charlee Bear",
    name: "Original Crunch with Liver",
    kind: "treat",
    barcodes: [],
    ingredients: "Wheat Flour, Chicken Liver, Wheat Gluten, Salt and Mixed Tocopherols (to preserve freshness).",
    sourceUrl: "https://charleebear.com/products/with-liver/",
    sourceLabel: "Charlee Bear product page",
    checked: CHECKED,
  },
  {
    id: "charlee-bear-cheese-egg",
    brand: "Charlee Bear",
    name: "Original Crunch with Cheese & Eggs",
    kind: "treat",
    barcodes: [],
    ingredients: "Wheat Flour, Cheese, Wheat Gluten, Dried Egg Product, Salt, Brewer's Yeast and Mixed Tocopherols (to preserve freshness).",
    sourceUrl: "https://charleebear.com/products/with-cheese-eggs/",
    sourceLabel: "Charlee Bear product page",
    checked: CHECKED,
  },
];

export const samplePresets: SamplePreset[] = [
  {
    id: "fromm-high-score",
    label: "Named chicken, grains, salmon oil",
    blurb: "Fromm Gold Adult: chicken first, named grains, flaxseed, and salmon oil.",
    productId: "fromm-gold-adult",
  },
  {
    id: "salmon-grain-free",
    label: "Salmon food with legumes",
    blurb: "Taste of the Wild Pacific Stream: salmon first, grain-free, peas and lentils in the top ingredients.",
    productId: "taste-of-the-wild-pacific-stream",
  },
  {
    id: "grocery-treat-dyes",
    label: "Grocery treat with dyes",
    blurb: "Beggin' Strips Bacon Flavor: sugar, BHA, and artificial colors on the label.",
    productId: "beggin-strips-bacon",
  },
  {
    id: "large-breed-puppy",
    label: "Large-breed puppy food",
    blurb: "Royal Canin Golden Retriever Puppy: AAFCO growth wording for large-size dogs.",
    productId: "royal-canin-golden-puppy",
  },
];

export function catalogById(id: string): CatalogProduct | undefined {
  return catalogProducts.find((product) => product.id === id);
}

export function catalogByBarcode(barcode: string): CatalogProduct | undefined {
  const keys = new Set(barcodeLookupKeys(barcode));
  if (keys.size === 0) return undefined;
  return catalogProducts.find((product) => product.barcodes.some((code) => barcodeLookupKeys(code).some((key) => keys.has(key))));
}

export function searchCatalog(query: string): CatalogProduct[] {
  const needle = query.trim().toLowerCase();
  if (!needle) return catalogProducts.slice(0, 8);
  return catalogProducts.filter((product) => `${product.brand} ${product.name}`.toLowerCase().includes(needle)).slice(0, 12);
}
