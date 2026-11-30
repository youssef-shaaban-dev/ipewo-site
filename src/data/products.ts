export interface Product {
  id: string;
  nameEn: string;
  nameAr: string;
  slugAr?: string;
  slugEn?: string;
  descEn?: string;
  descAr?: string;
  images?: string[];
}

export interface Category extends Product {
  isCategory: boolean;
  subProducts?: Product[];
}

export const productsData: Category[] = [
  {
    id: "pre-filters",
    nameEn: "Pre-filters",
    nameAr: "الفلاتر الابتدائية",
    slugAr: "الفلاتر-الابتدائية",
    slugEn: "pre-filters",
    isCategory: true,
    images: ["/images/catalog/pre-filters-1.webp"],
    subProducts: [
      {
        id: "aluminum",
        nameEn: "Aluminum filters",
        nameAr: "الفلاتر الالومنيوم",
        slugAr: "الفلاتر-الالومنيوم",
        slugEn: "aluminum",
        images: ["/images/catalog/pre-filters-aluminum-1.webp", "/images/catalog/pre-filters-aluminum-2.webp", "/images/catalog/pre-filters-aluminum-3.webp", "/images/catalog/pre-filters-aluminum-4.webp", "/images/catalog/pre-filters-aluminum-5.webp", "/images/catalog/pre-filters-aluminum-6.webp"],
        descAr: `فلاترالالومنيوم :Class G2

          المقاسات الاستاندرد ( بالسم )
          59.2 سم طول  * 59.2 سم  عرض* 4.5سم ( سمك )
          59.2 سم طول * 29.7 سم  عرض * 4.5سم ( سمك )
          29.7 سم طول * 29.7 سم  عرض * 4.5سم ( سمك )
          59.2 سم طول  * 59.2 سم  عرض* 2.2سم ( سمك )
          59.2 سم طول * 29.7 سم  عرض * 2.2سم ( سمك )
          29.7 سم طول * 29.7 سم  عرض * 2.2سم ( سمك

          ومتوفر اي مقاسات الاخري ومتوفر الفريم الصاج -الالومنيوم -الاستانلس حسب الطلب

          الاستخدامات : في تنقية الهواء بانظمة التكييف المركزي
          مثالية للاستخدام في البيئات الشاقة التي تتطلب قوة ميكانيكية عالية و / أو درجات
          حرارة تشغيل عالية (تصل إلى 250 درجة مئوية).

          فلاتر وحدات :AHU    &   فلاتر وحدات :DX

          فلاتر وحدات : مراوحFan section

          فلاتر منع الاتربة داخل المكان :`,
        descEn: `Aluminum Filters: Class G2

          Standard Sizes (cm):
          59.2 cm (L) x 59.2 cm (W) x 4.5 cm (Thickness)
          59.2 cm (L) x 29.7 cm (W) x 4.5 cm (Thickness)
          29.7 cm (L) x 29.7 cm (W) x 4.5 cm (Thickness)
          59.2 cm (L) x 59.2 cm (W) x 2.2 cm (Thickness)
          59.2 cm (L) x 29.7 cm (W) x 2.2 cm (Thickness)
          29.7 cm (L) x 29.7 cm (W) x 2.2 cm (Thickness)

          Custom sizes are available. Frame options include sheet metal, aluminum, and stainless steel, depending on requirements.

          Applications: Air purification in central air conditioning systems.
          Ideal for use in demanding environments requiring high mechanical strength and/or high operating temperatures (up to 250°C).

          Filters for AHU and DX units

          Filters for fan sections

          Filters for indoor dust prevention`
      },
      {
        id: "felt",
        nameEn: "Plated filters",
        nameAr: "الفلاتر اللباد",
        slugAr: "الفلاتر-اللباد",
        slugEn: "felt",
        images: ["/images/catalog/pre-filters-felt-1.webp", "/images/catalog/pre-filters-felt-2.webp", "/images/catalog/pre-filters-felt-3.webp"],
        descAr: `فلاتراللباد : Class G3/G4

          ستخدم كمرحلة ترشيح أولى في ترشيح الجسيمات الخشنة ، وقد تم اختبارها وفقًا لمعيار EN 779: 2012
          الكفاءة G3-G4. وسيط المرشح مصنوع من الألياف الاصطناعية المموجة ، مما يزيد من مساحة الترشيح ويسمح بقدرة أعلى على جمع الغبار

          فلاتر وحدات FAN COIL UNITS G3/G4`,
        descEn: `Plated ( LABAD ) Filters: Class G3/G4

          Used as a first-stage filter for coarse particle filtration; tested in accordance with the EN 779:2012 standard.
          Efficiency: G3-G4. The filter medium is made of pleated synthetic fibers, which increases the filtration surface area and allows for higher dust-holding capacity.

          Fan Coil Unit Filters (G3/G4):

          ستخدم كمرحلة ترشيح أولى في ترشيح الجسيمات الخشنة ، وقد تم اختبارها وفقًا لمعيار EN 779: 2012
          الكفاءة G3-G4. وسيط المرشح مصنوع من الألياف الاصطناعية المموجة ، مما يزيد من مساحة الترشيح ويسمح بقدرة أعلى على جمع الغبار

          فلاتر وحدات FAN COIL UNITS G3/G4`
      },
      {
        id: "cardboard",
        nameEn: "Cardboard filters",
        nameAr: "الفلاتر الكرتون",
        slugAr: "الفلاتر-الكرتون",
        slugEn: "cardboard",
        images: ["/images/catalog/pre-filters-cardboard-1.webp", "/images/catalog/pre-filters-cardboard-2.webp", "/images/catalog/pre-filters-cardboard-3.webp", "/images/catalog/pre-filters-cardboard-4.webp"],
        descAr: `- فلاتر الكرتون : : Class G4

          فلتر الكرتون بإطار من الورق المقوى وفئة ترشيح Class G4 هو فلتر هواء أولي (Pre-filter) يُستخدم لحجز الجسيمات الخشنة الكبيرة في أنظمة التكييف والتهوية (HVAC).
          المواصفات والخصائص
          فئة الكفاءة (Class G4): يُصنف ضمن الفلاتر الخشنة وفقاً لمعيار EN779، وتبلغ كفاءته في احتجاز الغبار الاصطناعي نحو 90%.
          حجم الجسيمات المستهدفة: مصمم لالتقاط الجسيمات التي يزيد حجمها عن 10 ميكرومتر (مثل: الغبار الخشن، الرمل، حبوب اللقاح، الشعر، الحشرات، وأوراق الشجر). [
          تصميم الإطار: إطار من الورق المقوى (الكرتون) المتين والمقاوم للتشوه، ويكون غالباً بتصميم مطوي على شكل حرف "V" لزيادة مساحة السطح وتعزيز قدرة احتجاز الغبار وتقليل مقاومة تدفق الهواء.
          الوظيفة والأهمية
          الترشيح الأولي: يتم وضعه في المرحلة الأولى لمدخل الهواء لحماية الفلاتر الرئيسية عالية الكفاءة (مثل F7 أو F9 أو HEPA) من الانسداد. 
          حماية المعدات: يمنع دخول الأوساخ إلى مراوح ومحركات وحدات معالجة الهواء (AHU) وقنوات التهوية، مما يطيل عمر النظام الاقتصادي والتشغيلي.`,
        descEn: `.
          Cardboard  Carton Filters: Class G4

          The cardboard-framed filter (Class G4) is a pre-filter used to capture large, coarse particles in HVAC systems.
          Specifications and Characteristics:
          Efficiency Class (Class G4): Classified as a coarse filter under the EN779 standard, with a synthetic dust capture efficiency of approximately 90%.
          Target Particle Size: Designed to capture particles larger than 10 micrometers (e.g., coarse dust, sand, pollen, hair, insects, and leaves).
          Frame Design: Features a durable, deformation-resistant cardboard frame, typically with a V-shaped pleated design to increase surface area, enhance dust-holding capacity, and reduce airflow resistance.

          Function and Importance
          • Pre-filtration: Installed at the air intake stage to protect high-efficiency main filters (such as F7, F9, or HEPA) from clogging.
          • Equipment Protection: Prevents dirt from entering the fans and motors of Air Handling Units (AHUs) and ventilation ducts, thereby extending the system's operational lifespan and cost-effectiveness.`
      },
      {
        id: "carbon",
        nameEn: "Carbon filters",
        nameAr: "فلاتر الكربون",
        slugAr: "فلاتر-الكربون",
        slugEn: "carbon",
        images: ["/images/catalog/pre-filters-carbon-1.webp", "/images/catalog/pre-filters-carbon-2.webp", "/images/catalog/pre-filters-carbon-3.webp"],
        descAr: `فلاتر الكربون :Active Carbon Filters

          فلاتر الكربون النشط (Activated Carbon Filters) هي أنظمة تنقية تعتمد على الامتزاز السطحي لإزالة الروائح، والغازات، والمركبات العضوية، والكلور من الهواء.
          كيف يعمل فلتر الكربون النشط :
          الامتزاز (Adsorption): تلتصق الجزيئات والملوثات بسطح الكربون الداخلي الواسع وليس بمسامه فقط.المساحة السطحية: يتميز جرام واحد من الكربون النشط بمساحة سطحية هائلة تتيح له احتجاز كميات كبيرة من الشوائب.إزالة المواد الكيميائية: يلتقط الغازات، والروائح الكورية، والمركبات العضوية المتطايرة (VOCs).الاستخدامات الرئيسية يُستخدم في أجهزة تنقية الهواء`,
        descEn: `Activated Carbon Filters

          Activated carbon filters are purification systems that rely on surface adsorption to remove odors, gases, organic compounds, and chlorine from the air.
          How an activated carbon filter works:
          Adsorption: Molecules and pollutants adhere to the vast internal surface area of ​​the carbon, not just its pores. Surface Area: A single gram of activated carbon possesses an immense surface area, enabling it to trap large quantities of impurities. Chemical Removal: It captures gases, odors, and volatile organic compounds (VOCs). Primary Uses: Used in air purifiers.`
      },
      {
        id: "fan-coil",
        nameEn: "Fan coil filters",
        nameAr: "فلاتر الفان كويل",
        slugAr: "فلاتر-الفان-كويل",
        slugEn: "fan-coil",
        images: ["/images/catalog/pre-filters-fan-coil-1.webp", "/images/catalog/pre-filters-fan-coil-2.webp", "/images/catalog/pre-filters-fan-coil-3.webp"],
        descAr: `فلاتر وحدات FAN COIL UNITS( G2) :

          فلاتر وحدات FAN COIL UNITS G3/G4 :

          هي فلاتر خشنة تُستخدم كخط دفاع أول لتنقية الهواء وحماية الملفات الداخلية
          ما هو تصنيف G2؟
          المعيار: طبقاً للمواصفات الأوروبية القديمة (EU2) أو المواصفات الحالية (ISO Coarse)
          الكفاءة: مصممة لحجز الجزيئات الكبيرة والغبار الخشن بنسبة تتراوح بين 50% إلى 60% للأجسام التي أكبر من 10 ميكرون.
          الوظيفة والأهمية في وحدات (FCU)
          حماية الكويل: تمنع تراكم الأتربة والأوساخ على ملفات التبريد أو التسخين (Coils)، مما يحافظ على كفاءة تبادل الحرارة.
          دعم تدفق الهواء: تضمن مرور الهواء بانتظام دون إعاقة كبيرة تدفع المروحة لزيادة استهلاك الطاقة.]
          عمر أطول للمروحة: تحمي أجزاء المروحة الداخلية من التآكل أو الانسداد
          خصائص ومواصفات فلاتر G2 للـ Fan Coil
          خامة التصنيع: تصنع غالباً من ألياف صناعية (Synthetic Polyester) غير منسوجة أو ألياف البولي يوريثان القابلة للغسيل.]
          الإطار: تأتي غالباً بإطار معدني خفيف من المجلفن أو سلك معدني (Wire Frame) لسهولة التركيب والفِك.]
          **هبوط الضغط (Pressure Drop): تتميز بمقاومة منخفضة لمرور الهواء (Low Resistance)، وهو أمر ضروري لمراوح وحدات الفان كويل الصغيرة]
          السمك: تتراوح السُمكات القياسية لها غالباً بين 6 إلى 10 ملم.
          الصيانة والنظافة
          القابلية للغسيل: العديد من فلاتر (G2) المستخدمة في الفان كويل تكون قابلة للغسيل بالماء وإعادة الاستخدام بعد جفافها تماماً.
          دورية التنظيف: يُنصح بفحصها وتنظيفها دورياً (كل شهر إلى 3 أشهر حسب بيئة المكان) لضمان جودة الهواء واستمرار كفاءة التكييف`,
        descEn: `Fan Coil Unit Filters (G2):

          Fan Coil Unit Filters (G3/G4):

          These are coarse filters used as a first line of defense for air purification and the protection of internal coils.
          What is the G2 classification?
          Standard: Based on older European specifications (EU2) or current specifications (ISO Coarse).
          Efficiency: Designed to capture large particles and coarse dust, with an efficiency of 50% to 60% for particles larger than 10 microns.
          Function and Importance in Fan Coil Units (FCUs)
          Coil Protection: Prevents the accumulation of dust and dirt on cooling or heating coils, thereby maintaining heat exchange efficiency.
          Airflow Support: Ensures steady airflow without significant obstruction that would otherwise force the fan to increase energy consumption.
          Extended Fan Lifespan: Protects internal fan components from wear or clogging.
          haracteristics and Specifications of G2 Fan Coil Filters
          Material:** Typically made from non-woven synthetic fibers (synthetic polyester) or washable polyurethane fibers.
          Frame:** Usually features a lightweight galvanized metal frame or a wire frame for easy installation and removal.
          Pressure Drop:** Characterized by low air resistance, which is essential for the fans in small fan coil units.
          Thickness:** Standard thicknesses typically range from 6 to 10 mm.
          Maintenance and Cleaning
          Washability:** Many G2 filters used in fan coil units are washable with water and reusable after drying completely.
          Cleaning Frequency:** Periodic inspection and cleaning are recommended (every 1 to 3 months, depending on the environment) to ensure air quality and maintain air conditioning efficiency.`
      },
      {
        id: "fiberglass",
        nameEn: "Fiberglass filters",
        nameAr: "فلاتر الفيبر جلاس",
        slugAr: "فلاتر-الفيبر-جلاس",
        slugEn: "fiberglass",
        images: ["/images/catalog/pre-filters-fiberglass-1.webp", "/images/catalog/pre-filters-fiberglass-2.webp"],
        descAr: `فلاتر الفيبر جلاس :

          FILTER CLASS: G3
          MEDIA: Glass Fiber
          FRAME TYPE: Cardboard
          APPLICATION: Prefilter for HVAC,spray booth
          MAX OPERATING TEMPERATURE: 75 ºc
          compact solution for painting chambers

          متوفر بالفريم الكرتون`,
        descEn: `Fiberglass Filters:

          Filter Class: G3
          Media: Glass Fiber
          Frame Type: Cardboard
          Application: Pre-filter for HVAC and spray booths
          Max Operating Temperature: 75°C
          Compact solution for paint booths

          Available with a cardboard frame.`
      }
    ],
    descAr: `الفلاتر الابتدائية
الفلاتر الابتدائية مرشحات هواء تُستخدم بشكل أساسي في أنظمة التدفئة والتهوية وتكييف الهواء، وكذلك في العمليات الصناعية وغرف الأبحاث الغرف النظيفة وهي مصممة لتنقية الهواء من الجسيمات مثل الغبار والأتربة وحبوب اللقاح والبكتيريا وغيرها من الملوثات مما يجعلها عنصراً أساسياً لتحسين جودة الهواء، والحد من مسببات الحساسية، وضمان كفاءة أنظمة التدفئة والتهوية وتكييف الهواء؛ كما تُستخدم أيضاً كمرشحات أولية في وحدات معالجة الهواء متعددة المراحل لمختلف التطبيقات.
التركيب وآلية العمليتكون المرشح اللوحي عادةً من إطار يُصنع غالباً من الورق المقوى أو البلاستيك أو المعدن تُثبَّت بداخله مادة الترشيح وتختلف مادة الترشيح باختلاف نوع المرشح، إلا أنها تتكون عادةً من مزيج من الألياف الصناعية، أو الأسلاك الفولاذية، أو الألياف الزجاجية، أو الكربون وتتميز هذه المادة بكثافة وبنية محددة تسمح بمرور تيار الهواء عبرها، مع احتجاز الجسيمات أو الشوائب الموجودة في الهواء.`,
    descEn: `Primary Filters
Primary filters are air filters mainly used in HVAC systems, as well as industrial processes and clean rooms. They are designed to purify air from particles like dust, dirt, pollen, bacteria and other pollutants. This makes them an essential element for improving air quality, reducing allergens and ensuring HVAC efficiency. They are also used as primary filters in multi-stage air handling units for various applications.
Structure and Mechanism: The panel filter usually consists of a frame made of cardboard, plastic or metal. The filter media is fixed inside it. The filter media varies depending on the type of filter, but it usually consists of a mixture of synthetic fibers, steel wire, fiberglass or carbon. This material has a specific density and structure that allows air flow through it, while trapping particles or impurities in the air.`
  },
  {
    id: "bag-and-rigid",
    nameEn: "Bag and rigid filters",
    nameAr: "فلاتر الباج والريجد",
    slugAr: "فلاتر-الباج-والريجد",
    slugEn: "bag-and-rigid",
    isCategory: true,
    images: ["/images/catalog/bag-and-rigid-1.webp", "/images/catalog/bag-and-rigid-2.webp", "/images/catalog/bag-and-rigid-3.webp", "/images/catalog/bag-and-rigid-4.webp", "/images/catalog/bag-and-rigid-5.webp", "/images/catalog/bag-and-rigid-6.webp", "/images/catalog/bag-and-rigid-7.webp", "/images/catalog/bag-and-rigid-8.webp", "/images/catalog/bag-and-rigid-9.webp"],
    descAr: `الفلاتر الباج : Pocket filters ( bag filters ) F5-F6-F7-F8

      المقاسات الاستاندرد :بالسم :

      59.2 سم طول  * 59.2 سم  عرض* 50سم ( طول الجيب ) عدد8 جيب

      59.2 سم طول * 29.7 سم  عرض * 50سم ( طول الجيب ) عدد8 جيب

      29.7سم طول * 29.7 سم  عرض * 50سم ( طول الجيب ) عدد4 جيب

      ومتوفر اي مقاسات الاخري

      فلاتر الريجد Rigid Filters  ( V-bank ):F7-F8-F9

      manufactured from mini-pleat packs of high quality paper with thermoplastic separators, sealed in a 'V' pattern into either a 20mm or 25mm headed plastic frame.`,
    descEn: `Pocket filters ( bag filters ) F5-F6-F7-F8

      Standard dimensions (in cm):

      59.2 cm (L) x 59.2 cm (W) x 50 cm (pocket depth) - 8 pockets

      59.2 cm (L) x 29.7 cm (W) x 50 cm (pocket depth) - 8 pockets

      29.7 cm (L) x 29.7 cm (W) x 50 cm (pocket depth) - 4 pockets

      Other sizes are also available

      Rigid Filters  ( V-bank ):F7-F8-F9

      manufactured from mini-pleat packs of high quality paper with thermoplastic separators, sealed in a 'V' pattern into either a 20mm or 25mm headed plastic frame.`
  },
  {
    id: "foam",
    nameEn: "Foam filters",
    nameAr: "فلاتر الفوم",
    slugAr: "فلاتر-الفوم",
    slugEn: "foam",
    isCategory: true,
    images: ["/images/catalog/foam-1.webp", "/images/catalog/foam-2.webp", "/images/catalog/foam-3.webp"],
    descAr: `- فلاتر الفوم :
      Reticulated polyurethane filter foam
      Washable Panel Air Filter (Comparable to Grade G3 or G4 to EN779:2012

      متوفر الفريم الصاج -الالومنيوم -الاستانلس حسب الطلب
      82-90 %الكفاءة
      Polyether foams exhibit outstanding resistance
      to acids and bases. They are also more resistant
      to hydrolysis and other forms of chemical attack
      than is the case with polyester foams`,
    descEn: `Foam Filters:
      Reticulated polyurethane filter foam
      Washable Panel Air Filter (Comparable to Grade G3 or G4 per EN779:2012)

      Frames available in sheet metal, aluminum, or stainless steel upon request.
      Efficiency: 82-90%
      Polyether foams exhibit outstanding resistance to acids and bases. They are also more resistant to hydrolysis and other forms of chemical attack than polyester foams.`
  },
  {
    id: "hepa",
    nameEn: "HEPA filters",
    nameAr: "الفلاتر الهيبا",
    slugAr: "الفلاتر-الهيبا",
    slugEn: "hepa",
    isCategory: true,
    images: ["/images/catalog/hepa-1.webp"],
    subProducts: [
      {
        id: "v-shape",
        nameEn: "V-shape",
        nameAr: "فلاتر V-Shape",
        slugAr: "فلاتر-v-shape",
        slugEn: "v-shape",
        images: ["/images/catalog/hepa-v-shape-1.webp", "/images/catalog/hepa-v-shape-2.webp"],
        descAr: `1-Abslute HEPA filter V-Shape ( H13-H14)

          Manufactured from mini-pleat packs of high quality micro glass paper, bonded into 'V' banks and sealed into a galvanized frame. A neoprene gasket is fitted on clean air side.

          المقاسات الاستاندرد :بالسم :

          61 سم * 61 سم * 29.7 سم            كمية الهواء الداخلة للفلتر 4000 متر 3 / س

          60 سم * 60 سم * 29.7 سم            كمية الهواء الداخلة للفلتر 4000 متر 3 / س

          59.2 سم * 59.2 سم * 29.7 سم            كمية الهواء الداخلة للفلتر 4000 متر 3 / س

          60 سم * 30 سم * 29.7 سم            كمية الهواء الداخلة للفلتر 2000 متر 3 / س

          61 سم * 30.5 سم * 29.7 سم            كمية الهواء الداخلة للفلتر 2000 متر 3 / س

          30.5سم * 30.5 سم * 29.7 سم            كمية الهواء الداخلة للفلتر 2000 متر 3 / س

          ( جميع الفلاتر تحتوي علي شهادات اختبار من المصنع لها )`,
        descEn: `1-Abslute HEPA filter V-Shape ( H13-H14)

          Manufactured from mini-pleat packs of high quality micro glass paper, bonded into 'V' banks and sealed into a galvanized frame. A neoprene gasket is fitted on clean air side.

          (All filters come with factory-tested certifications.)`
      },
      {
        id: "abslute-mini-plate",
        nameEn: "Absolute (mini-pleat)",
        nameAr: "فلاتر ابسيولوت ميني بليت",
        slugAr: "فلاتر-ابسيولوت-ميني-بليت",
        slugEn: "abslute-mini-plate",
        images: ["/images/catalog/hepa-abslute-mini-plate-1.webp", "/images/catalog/hepa-abslute-mini-plate-2.webp"],
        descAr: `2- Abslute HEPA filter(H13- H14)

          Manufactured using high-quality borosilicate micro glass paper with either aluminum or Kraft separators, sealed into a wooden or galvanized case with a 2 part polyurethane sealant. A neoprene gasket is fitted on clean air side.

          تركب في انظمة التكييف المركزي الخاصة ( بالمعامل والمختبرات والمستشفيات والصناعات المختلفة )

          ( جميع الفلاتر تحتوي علي شهادات مختبرة من المصنع لها )`,
        descEn: `2- Abslute HEPA filter(H13- H14)

          Manufactured using high-quality borosilicate micro glass paper with either aluminum or Kraft separators, sealed into a wooden or galvanized case with a 2 part polyurethane sealant. A neoprene gasket is fitted on clean air side.

          Installed in central air conditioning systems for facilities such as laboratories, hospitals, and various industrial plants.

          (All filters come with factory-issued test certificates.)`
      },
      {
        id: "terminal",
        nameEn: "Terminal",
        nameAr: "فلاتر تيرمينال",
        slugAr: "فلاتر-تيرمينال",
        slugEn: "terminal",
        images: ["/images/catalog/hepa-terminal-1.webp", "/images/catalog/hepa-terminal-2.webp"],
        descAr: `3-Terminal abslute HEPA filter ( H14 )   (  ذو الرقبة ) HEPA HOOD

          المقاسات الاستاندرد :بالسم :
          60 سم * 60 سم * 15 سم            كمية الهواء الداخلة للفلتر حوالي 580 متر 3 / س الضغط حوالي120 Pa

          60 سم * 121 سم * 15 سم            كمية الهواء الداخلة للفلتر حوالي1170 متر 3 / س الضغط حوالي120 Pa
          ومتوفر اي مقاسات الاخري حسب الطلب

          يتم تركيبها علي الاسقف المعلقة

          ( جميع الفلاتر تحتوي علي شهادات مختبرة من المصنع لها )`,
        descEn: `3-Terminal abslute HEPA filter ( H14 )  - HEPA HOOD

          Standard dimensions (cm):
          60 cm × 60 cm × 15 cm            Airflow: approx. 580 m³/h; Pressure: approx. 120 Pa

          60 cm × 121 cm × 15 cm            Airflow: approx. 1170 m³/h; Pressure: approx. 120 Pa
          Other sizes are available upon request.

          Designed for installation in suspended ceilings.

          (All filters come with factory test certificates.)`
      },
      {
        id: "deep-plate",
        nameEn: "Deep Plate",
        nameAr: "فلاتر ديب بليت",
        slugAr: "فلاتر-ديب-بليت",
        slugEn: "deep-plate",
        images: ["/images/catalog/hepa-deep-plate-1.webp", "/images/catalog/hepa-deep-plate-2.webp"],
        descAr: `Deep pleat absolute HEPA filter (ALUMINUM SEPERATOR)

          . Filter media Water repellent glass fibre paper folded with constantly calibrated spacing. Separation with thermoplastic threads.
          Galvanised steel frame..
          Maximum temperature: 80 °C (continuous operation)
          Maximum relative humidity: 100%
          Recommended final pressure drop: 250 Pa
          they can be used in air-conditioning and ventilation systems, in systems requiring high cleanliness and/or sterility levels (laboratories, electronics, food, pharmaceutical industries and hospital sector) and for removing harmful dust being exhausted.
          They are installed inside ducts, directly into the AHU or in appropriate housings

          ( جميع الفلاتر تحتوي علي شهادات مختبرة من المصنع لها )`,
        descEn: `Deep pleat absolute HEPA filter (ALUMINUM SEPERATOR)

          . Filter media Water repellent glass fibre paper folded with constantly calibrated spacing. Separation with thermoplastic threads.
          Galvanised steel frame..
          Maximum temperature: 80 °C (continuous operation)
          Maximum relative humidity: 100%
          Recommended final pressure drop: 250 Pa
          they can be used in air-conditioning and ventilation systems, in systems requiring high cleanliness and/or sterility levels (laboratories, electronics, food, pharmaceutical industries and hospital sector) and for removing harmful dust being exhausted.
          They are installed inside ducts, directly into the AHU or in appropriate housings

          (All filters come with factory test certificates.)`
      },
      {
        id: "high-temprature-filters",
        nameEn: "High Temperature Filters",
        nameAr: "فلاتر درجات الحرارة العالية",
        slugAr: "فلاتر-درجات-الحرارة-العالية",
        slugEn: "high-temprature-filters",
        images: ["/images/catalog/hepa-high-temprature-filters-1.webp"],
        descAr: `High-Temperature Filters
          فلاتر درجات الحرارة العالية

          تُستخدم مواد متينة ومقاومة للحرارة في مرشحات صُممت خصيصاً للعمل في بيئات ذات درجات حرارة عالية. وتعمل هذه المرشحات على إزالة الملوثات المحمولة جواً لحماية العمليات التي تعتمد على الهواء الساخن، بما في ذلك عمليات تصنيع الأغذية والتصوير الفوتوغرافي. وتُصنع المكونات من مواد تتحمل درجات الحرارة المرتفعة، كما يتيح نظام التعشيق الميكانيكي الاستغناء عن استخدام المواد اللاصقة أو مواد منع التسرب؛ مما يثمر عن أداء ترشيح يتميز بمقاومة التلف والتحلل.`,
        descEn: `High-Temperature Filters
          uses durable, heat-resistant materials in filters specially designed for high-temperature environments. These filters remove airborne contaminants to protect processes that use hot air, including food processing and photography. Components are made of materials that stand up to high temperatures. Mechanical interlocking means no glues or sealants are needed. The result is filtration performance that's resistant to damage and degradation.`
      },
      {
        id: "ulpa-filters",
        nameEn: "ULPA Filters",
        nameAr: "فلاتر ألبا فائقة الكفاءة",
        slugAr: "فلاتر-البا",
        slugEn: "ulpa-filters",
        images: ["/images/catalog/hepa-ulpa-filters-1.webp", "/images/catalog/hepa-ulpa-filters-2.webp"],
        descAr: `Ulpa Filters

          يُعد مرشح ULPA (مرشح الهواء فائق الكفاءة في احتجاز الجسيمات) نظاماً متطوراً لترشيح الهواء، حيث يزيل ما لا يقل عن 99.999% من الجسيمات العالقة في الهواء التي يصل حجمها إلى 0.12 ميكرون.
          •الكفاءة: يلتقط ما بين 99.999% و99.999995% من الجسيمات فائقة الدقة (بما في ذلك الفئات U15 وU16 وU17).
          •حجم الجسيمات: يستهدف جسيمات صغيرة بحجم 0.12 ميكرون (120 نانومتر)، متفوقاً بذلك على مرشحات HEPA القياسية التي تستهدف جسيمات بحجم 0.3 ميكرون.`,
        descEn: `Ulpa Filters

          A ULPA (Ultra-Low Particulate Air) filter is an advanced air filtration system that removes at least 99.999% of airborne particles down to 0.12 microns in size
          Efficiency: Captures 99.999% to 99.999995% of ultrafine particles (including classes U15, U16, and U17).
          Particle Size: Targets particles as small as 0.12 microns (120 nanometers), outperforming standard HEPA filters which target 0.3 microns.`
      }
    ],
    descAr: `فلاتر HEPA
      يمكن فلاتر الهواء عالي الكفاءة لاحتجاز الجسيمات (HEPA) إزالة ما يتراوح بين 99.97% و99.99% من الجسيمات المحمولة جواً التي تبلغ أحجامها 0.3 ميكرون أو أصغر أو أكبر من ذلك. ويتم تصنيف الكفاءة بناءً على أسوأ مستوى ممكن للأداء؛ لذا يمكن اعتبار النسبة 99.97% أو "أفضل" من ذلك.
      تُختبر فلاترHEPA باستخدام جسيمات هوائية بحجم 0.3 ميكرون، نظراً لأن هذا الحجم يُعد الأصعب من حيث قدرة المرشح على التقاطه. وفي الواقع، تتمتع فلاتر HEPA بكفاءة أعلى في التقاط الجسيمات الأصغر حجماً، مثل تلك التي تماثل حجم الفيروسات (والتي يبلغ متوسط ​​حجمها 0.1 ميكرون).`,
    descEn: `HEPA filters
      A high-efficiency particulate air (HEPA) filter can remove 99.97% - 99.99% of airborne particles that are equal to, smaller or larger than 0.3 microns in size The efficiency is rated based on the worst level possible, so think about it as 99.97% or BETTER.
      HEPA filters are tested using air particles that are 0.3 micron size as those are the most difficult size for a HEPA filter to catch. HEPA filters are actually more efficient at capturing smaller-sized particles, like those the size of viruses (which on average are 0.1 microns)`
  },
  {
    id: "paint-booth-rolls",
    nameEn: "Paint booth filters rolls",
    nameAr: "رولات فلاتر الدهان",
    slugAr: "رولات-فلاتر-الدهان",
    slugEn: "paint-booth-rolls",
    isCategory: true,
    images: ["/images/catalog/paint-booth-rolls-1.webp", "/images/catalog/paint-booth-rolls-2.webp", "/images/catalog/paint-booth-rolls-3.webp", "/images/catalog/paint-booth-rolls-4.webp", "/images/catalog/paint-booth-rolls-5.webp", "/images/catalog/paint-booth-rolls-6.webp", "/images/catalog/paint-booth-rolls-7.webp", "/images/catalog/paint-booth-rolls-8.webp"],
    descAr: `متوفر جميع الرولات الخاصة بغرف الدهان :

      1-رول فلتر سقف مقاس :

      ( 2 متر عرض * طول 20 متر  سمك  يبداء من 2 سم )

      2- رول فلتر جنب:


      ( 2 متر عرض * طول 20 متر  سمك  يبداء من 6 سم )

      3-رول فلتر ارضية :

      ( 1.5 متر عرض * طول 20 متر  سمك  يبداء من 6 سم )`,
    descEn: `All types of spray booth filter rolls are available:

      1- Ceiling filter roll:

      (2m width × 20m length; thickness starting from 2cm)

      2- Side filter roll (G4):

      (2m width × 20m length; thickness starting from 6cm)

      3- Floor filter roll:

      (1.5m width × 20m length; thickness starting from 6cm)`
  },
  {
    id: "dust-collectors",
    nameEn: "Dust collector filters",
    nameAr: "فلاتر مجمعات الأتربة",
    slugAr: "فلاتر-مجمعات-الاتربة",
    slugEn: "dust-collectors",
    isCategory: true,
    images: ["/images/catalog/dust-collectors-1.webp", "/images/catalog/dust-collectors-2.webp", "/images/catalog/dust-collectors-3.webp", "/images/catalog/dust-collectors-4.webp", "/images/catalog/dust-collectors-5.webp"],
    descAr: `فلاتر لمجمع الاتربة والمواد الدقيقة
      Needle Felt Filter Bag( Pocket Filters ) for Dust Collector
      Manufactroy all kind and size of dust Collector`,
    descEn: `Needle Felt Filter Bag( Pocket Filters ) for Dust Collector
      Manufactroy all kind and size of dust Collector`
  },
  {
    id: "filter-equipment",
    nameEn: "Filters manufacturing equipments",
    nameAr: "المهمات اللازمة لتصنيع الفلاتر",
    slugAr: "المهمات-اللازمة-لتصنيع-الفلاتر",
    slugEn: "filter-equipment",
    isCategory: true,
    images: ["/images/catalog/filter-equipment-1.webp", "/images/catalog/filter-equipment-2.webp", "/images/catalog/filter-equipment-3.webp", "/images/catalog/filter-equipment-4.webp", "/images/catalog/filter-equipment-5.webp", "/images/catalog/filter-equipment-6.webp", "/images/catalog/filter-equipment-7.webp"],
    descAr: `توريد وتصنيع المهمات اللازمة لتصنيع الفلاتر

      الشبك الخارجي للفلاتر :

      الفريمات الجاهزة ( الحديد - البلاستيك ):

      الصاج المقطع شرائح بسماكات مختلفة  ( الصاج المشرح )  :`,
    descEn: `Equipment required for filter manufacturing

      Outer mesh for filter :

      Frames (iron - plastic):

      Sheet metal cut into strips of varying thicknesses (slit sheet metal)`
  },
  {
    id: "cat-5",
    nameAr: "خامات فلاتر التكييف المركزي",
    nameEn: "Filters materials",
    slugAr: "خامات-فلاتر-التكييف-المركزي",
    slugEn: "cat-5",
    isCategory: true,
    images: ["/images/catalog/cat-5-1.webp", "/images/catalog/cat-5-2.webp", "/images/catalog/cat-5-3.webp", "/images/catalog/cat-5-4.webp", "/images/catalog/cat-5-5.webp", "/images/catalog/cat-5-6.webp", "/images/catalog/cat-5-7.webp", "/images/catalog/cat-5-8.webp", "/images/catalog/cat-5-9.webp", "/images/catalog/cat-5-10.webp", "/images/catalog/cat-5-11.webp"],
    descAr: `خامات الفلاتر Raw Roll Filters   :

      تقوم الشركة  باستيراد جميع انواع خامات الفلاتر من اجود الانواع :

      خامات للفلاتر اللباد                                                 خامات للفلاتر الباج

      خامات الفلاتر الكربون                                              خامات فلاترالكرتون

      خامات فلاتر الالومنيوم                                               خامات لفلاتر الدهان

      خامات الفلاتر الفوم                                                    خامات الفلاتر الهيبا`,
    descEn: `Filter Media (Raw Roll Filters):

      The company imports a wide range of high-quality filter media:

      Felt filters media                                                     Bag filters media

      Carbon filters media                                                Cardboard filters media

      Aluminum filters media                                             Paint filters media

      Foam filters media                                                    HEPA filters media`
  },
  {
    id: "cat-9",
    nameEn: "Importing",
    nameAr: "الاستيراد",
    slugAr: "الاستيراد",
    slugEn: "cat-9",
    isCategory: true,
    images: ["/images/catalog/cat-9-1.webp", "/images/catalog/cat-9-2.webp", "/images/catalog/cat-9-3.webp", "/images/catalog/cat-9-4.webp", "/images/catalog/cat-9-5.webp", "/images/catalog/cat-9-7.webp", "/images/catalog/cat-9-8.webp", "/images/catalog/cat-9-9.webp", "/images/catalog/cat-9-10.webp", "/images/catalog/cat-9-11.webp", "/images/catalog/cat-9-12.webp"],
    subProducts: [],
    descAr: `نبيع جميع انواع الفلاتر المستوردة من انحاء العالم :

      ايطالي - تركي  

      اماراتي 

      امريكي- ماليزي

     `,
    descEn: `We sell all types of filters imported from around the world:

      Italian - Turkish  

      Emirati 

      American-Malaysian`
  },
  {
    id: "cat-10",
    nameEn: "Sectors using filters",
    nameAr: "القطاعات التي تستخدم فلاتر التكييف المركزي",
    slugAr: "القطاعات-التي-تستخدم-فلاتر-التكييف-المركزي",
    slugEn: "cat-10",
    isCategory: true,
    images: ["/images/catalog/cat-10-1.webp", "/images/catalog/cat-10-2.webp", "/images/catalog/cat-10-3.webp", "/images/catalog/cat-10-4.webp", "/images/catalog/cat-10-5.webp", "/images/catalog/cat-10-6.webp"],
    subProducts: [],
    descAr: `بعض القطاعات تستخدم الفلاتربصفة مستمرة :

      المستشفيات                                   شركات انتاج الادوية

      المصانع وخاصة مصانع الاغذية                      قطاع البتروكيماويات ومحطات الطاقة

      المباني الادارية                                                              وسائل النقل`,
    descEn: `Some sectors use filters continuously:

      Pharmaceutical manufacturing companies                    Hospitals

      Petrochemicals and Power Plants Sector                   Factories, especially food processing plants.

      Administrative Buildings                                                        Means of transportation`
  },
  {
    id: "cat-11",
    nameEn: "Idea about filters",
    nameAr: "نبذة عن فلاتر التكييف المركزي",
    slugAr: "نبذة-عن-فلاتر-التكييف-المركزي",
    slugEn: "cat-11",
    isCategory: true,
    images: [
      "/images/catalog/cat-11-1.webp",
      "/images/catalog/cat-11-2.webp",
      "/images/catalog/cat-11-3.webp",
      "/images/catalog/cat-11-4.webp",
      "/images/catalog/cat-11-5.webp",
      "/images/catalog/cat-11-6.webp",
      "/images/catalog/cat-11-7.webp"
    ],
    subProducts: [],
    descAr: `تستخدم الفلاتر لتنقية وترشيح الهواء المكيف قبل ان ينتقل للانسان وانواعها:
      الفلتر الشبكي والجيبي والكربوني والهيبا وهو غالبا يستعمل في المستشفيات

      تقسيم الفلاتر طبقا لللاكواد :
      Standards
      ASHRAE 52.1 - This standard covers the determination of 'dust spot   efficiency' and 'dust weight arrestance'.
      ASHRAE 52.2 - This standard covers the general testing of removal efficiency by particle size.
      EN 779:2012 - This standard widely used in Europe defines the filtration classes according to the average filtration efficiency of particles with a diameter of 0.4 micron size.
      EN 16890 - This new standard defines the air concentrations of particles whose diameters are less than 10, 2.5 & 1 micron size.
      EN 1822:2009 - This standard covers HEPA filtration`,
    descEn: `Filters are used to purify and filter conditioned air before it reaches people. Types include mesh, pocket, and carbon filters, as well as HEPA filters-the latter being commonly used in hospitals.

      Classification of filters according to codes:
      Standards
      ASHRAE 52.1 - This standard covers the determination of 'dust spot   efficiency' and 'dust weight arrestance'.
      ASHRAE 52.2 - This standard covers the general testing of removal efficiency by particle size.
      EN 779:2012 - This standard widely used in Europe defines the filtration classes according to the average filtration efficiency of particles with a diameter of 0.4 micron size.
      EN 16890 - This new standard defines the air concentrations of particles whose diameters are less than 10, 2.5 & 1 micron size.
      EN 1822:2009 - This standard covers HEPA filtration`
  }
];


export function getCategorySlug(cat: Category, locale: string): string {
  if (locale === "ar") {
    return cat.slugAr || cat.nameAr.trim().replace(/\s+/g, "-");
  }
  return cat.slugEn || cat.id;
}

export function getProductSlug(product: Product, locale: string): string {
  if (locale === "ar") {
    return product.slugAr || product.nameAr.trim().replace(/\s+/g, "-");
  }
  return product.slugEn || product.id;
}

export function normalizeSlug(str: string): string {
  let decoded = str || "";
  try {
    while (decoded.includes("%")) {
      const next = decodeURIComponent(decoded);
      if (next === decoded) break;
      decoded = next;
    }
  } catch {
    // ignore malformed URI
  }
  return decoded
    .trim()
    .toLowerCase()
    .replace(/[\s_]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function findCategory(categorySlug: string): Category | undefined {
  const normalized = normalizeSlug(categorySlug);
  return productsData.find((cat) => {
    const id = normalizeSlug(cat.id);
    const slugAr = normalizeSlug(cat.slugAr || "");
    const slugEn = normalizeSlug(cat.slugEn || "");
    const nameAr = normalizeSlug(cat.nameAr);
    const nameEn = normalizeSlug(cat.nameEn);
    return (
      id === normalized ||
      slugAr === normalized ||
      slugEn === normalized ||
      nameAr === normalized ||
      nameEn === normalized
    );
  });
}

export function findSubProduct(cat: Category, subSlug: string): Product | undefined {
  const normalized = normalizeSlug(subSlug);
  return cat.subProducts?.find((sub) => {
    const id = normalizeSlug(sub.id);
    const slugAr = normalizeSlug(sub.slugAr || "");
    const slugEn = normalizeSlug(sub.slugEn || "");
    const nameAr = normalizeSlug(sub.nameAr);
    const nameEn = normalizeSlug(sub.nameEn);
    return (
      id === normalized ||
      slugAr === normalized ||
      slugEn === normalized ||
      nameAr === normalized ||
      nameEn === normalized
    );
  });
}

export function switchProductLocaleUrl(
  pathname: string,
  targetLocale: "ar" | "en"
): string {
  let decoded = pathname;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    // ignore
  }
  const clean = decoded.replace(/^\/+|\/+$/g, "");
  const parts = clean.split("/");

  if (parts[0] === "ar" || parts[0] === "en") {
    parts.shift();
  }

  const baseSegment = targetLocale === "ar" ? "الفلاتر" : "filters";

  if (parts[0] === "products" || parts[0] === "filters" || parts[0] === "الفلاتر" || parts[0] === "المنتجات") {
    if (parts.length >= 2) {
      const cat = findCategory(parts[1]);
      if (cat) {
        const targetCatSlug = targetLocale === "ar" ? (cat.slugAr || cat.id) : (cat.slugEn || cat.id);
        if (parts.length >= 3) {
          const sub = findSubProduct(cat, parts[2]);
          if (sub) {
            const targetSubSlug = targetLocale === "ar" ? (sub.slugAr || sub.id) : (sub.slugEn || sub.id);
            return `/${baseSegment}/${targetCatSlug}/${targetSubSlug}`;
          }
        }
        return `/${baseSegment}/${targetCatSlug}`;
      }
    }
    return `/${baseSegment}`;
  }

  return `/${parts.join("/")}`;
}
