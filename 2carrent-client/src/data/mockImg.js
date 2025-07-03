// Mock images for car models
const carModelImages = {
    // BMW Series
    58: 'https://img.icarcdn.com/autospinn/body/000000008531_45229107_dfd9_45af_a246_6f63116e72a6.png', // BMW 320D White 2022
    59: 'https://i.dailymail.co.uk/i/pix/2018/02/04/19/48E1967C00000578-0-image-a-19_1517773347034.jpg', // BMW X2 Gold Limited
    57: 'https://www.headlightmag.com/hlmwp/wp-content/uploads/2022/03/BMW-X5-xDrive30d-M-Sport-1-5.jpg', // BMW X5 M SPORT 2022 BLACK
    37: 'https://cdn.jdpower.com/ArticleImages/2022-BMW-220i-Coup%C3%A9-European-model-White-Front-Quarter-View.jpg', // BMW 220i white 2022
    36: 'https://platform.cstatic-images.com/in/v2/stock_photos/ddc4e6fb-c3f8-4c01-850a-fe98bd91cace/3e8e4e53-26d5-436a-8ebb-7752f54a2286.png', // BMW 530e Black 2022
    35: 'https://img.kaidee.com/prd/20250513/370713133/m/57c71245-e67e-4136-a7ed-9cedf1e9db3c.jpg', // BMW X5 2.0 Diesel White

    // Toyota Series
    63: 'https://file.chobrod.com/crop/445x310/2025/05/13/1-jpg-37aa_wm.webp', // Toyota CAMRY 2.0 Etrimo 2018 ขาว
    51: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQe0a48jWEjS1qdak487GFLMFsu_oyxMj6x6A&s', // Toyota Altis 2019
    50: 'https://img.icarcdn.com/autospinn/body/000000856483_2b89e598_0cf4_4d2c_918d_eb5588fcfd1c.jpg', // Toyota Altis New GT
    48: 'https://toyotabuzz.com/img/upload-webp/car/color/20230309182750_132166578.webp', // Toyota New Yaris
    47: 'https://www.tcc-rodban.com/wp-content/uploads/2023/04/P1229082-1100x674.jpg', // Toyota Yaris เก่า 5 Door
    22: 'https://toyotabuzz.com/img/upload-webp/car/color/20211103105354_466899619.webp', // Toyota Camry
    18: 'https://www.toyotakrungthai.com/wp-content/uploads/2024/11/gr-re.webp', // Toyota Altis
    17: 'https://car.go.th/api/v1/file/data?file_id=5491de71-efd3-4055-b113-f2277c49c576', // Toyota Vellfire
    15: 'https://toyotabuzz.com/img/upload-webp/car/color/20181219144546_748897248.webp', // Toyota Alphad
    14: 'https://image.makewebcdn.com/makeweb/m_1920x0/DGSEWiuYm/DefaultData/1_6_.webp', // Toyota Corolla Cross Hybrid
    13: 'https://toyotabuzz.com/img/upload-webp/car/color/20200605091701_941302608.webp', // Toyota Fortuner
    12: 'https://www.toyotabuzz.com/img/upload-webp/general/20240209070222_325708091.webp', // Toyota Corolla Cross
    11: 'https://www.toyotakhonkaen.com/wp-content/uploads/2022/08/Attitude-Black-Mica.png', // Toyota New Ativ
    1: 'https://www.grandprix.co.th/wp-content/uploads/2021/07/%E0%B9%82%E0%B8%95%E0%B9%82%E0%B8%A2%E0%B8%95%E0%B9%89%E0%B8%B2%E0%B8%A2%E0%B8%B2%E0%B8%A3%E0%B8%B4%E0%B8%AA-400x300@2x.jpg', // Toyota Yaris เก่า

    // Honda Series
    64: 'https://mystrongad.com/BPH_BillPageHonda/Digital/Accord/2023/webp/23-Honda-Accord-White.webp', // HONDA ACCORD 23
    65: 'https://mystrongad.com/EGH_ElkGroveHonda/Digital/Accord/2024/24-Honda-Accord-White.webp', // HONDA ACCORD 24
    53: 'https://autostation.com/wp-content/uploads/2023/05/Honda-CR-V-Europe-2s-1024x576-1.jpg', // Honda CRV
    52: 'https://cf.autodeft2.pw/content/20230705/new-honda-city-ehev-front-UyS50B.jpg', // Honda City HEV
    21: 'https://img.icarcdn.com/autospinn/body/000000446918_ac801f9a_4198_4bef_8838_525fd4ad60a3.png', // Honda City 1.0 4 Door
    20: 'https://img.pcauto.com/model/images/modelPic/th/honda-civic/454970665_1728539688327.png', // Honda Civic
    19: 'https://www.hondanon.com/wp-content/uploads/2017/05/HR-V_19-06-2018_002.jpg', // Honda HRV
    10: 'https://www.headlightmag.com/hlmwp/wp-content/uploads/2024/02/TURBO-SV_Exterior_008.jpg', // Honda City 1.0 turbo Hatchback

    // Mercedes Series
    56: 'https://paultan.org/image/2016/05/2016-Mercedes-Benz-CLA-250-4Matic-review-1.jpg', // BENZ CLA 250 AMG แดง
    41: 'https://www.firstclassbangkok.com/wp-content/uploads/s-300-front_enhance.jpg', // MERCEDES BENZ S300 2018 BLACK
    40: 'https://img.kaidee.com/prd/20250502/370689124/m/f056b456-c821-4c8d-b6bf-552c1fa34c51.jpg', // MERCEDES BENZ C350e AMG ดำ หลังคาแก้ว
    39: 'https://s.isanook.com/au/0/ud/11/56955/121.jpg', // MERCEDES BENZ E220 D 2018 ขาว
    38: 'https://www.headlightmag.com/hlmwp/wp-content/uploads/2023/05/Mercedes-Benz-A200-Facelift-Cosmos-Black.png', // MERCEDES BENZ A200 BLACK 2023

    // Mazda Series
    66: 'https://img.pcauto.com/model/images/modelPic/th/mazda-2/494803278_1743133803835.png', // Mazda 2
    62: 'https://uat.checkraka.com/uploaded/logo/6b/6b37c63e63a9c922d7f7c364721a33c5.webp', // Mazda Cx8

    // Ford Series
    61: 'https://www.car250.com/wp-content/uploads/2024/04/RANGER-1.webp', // Ford Ranger
    25: 'https://www.checkraka.com/uploaded/_resize/max500x333/ea/ea9b0cbfa4d077c505e95061ac4fefaa.webp', // Ford Everest

    // Mitsubishi Series
    54: 'https://www.mitsubishi-motors.co.th/content/dam/mitsubishi-motors-th/images/site-images/vehicle-page-assets/pajero-sport/2024/mainpage/pajero-mainpage-model-elite.jpg', // Mitsubishi Pajero

    // Nissan Series
    49: 'https://www-asia.nissan-cdn.net/content/dam/Nissan/th/vehicles/VLP/almera-my23/new/spec/vl-spec.jpg', // Nissan Almera

    // Electric Cars Series
    55: 'https://i0.wp.com/gwmkrabi.com/wp-content/uploads/2022/09/ORA-Good-Cat-Hamilton-White-Black-Roof.jpg?ssl=1', // ORA GOOD CAT 400 PRO สีขาว
    46: 'https://www.palangyanyon.com/wp-content/uploads/2023/02/Ora-good-cat-500-ULTRA-car.png', // Ora Good Cat Ultra 500
    45: 'https://www.reverautomotive.com/images/model/new-atto3/color/new-atto3-quantum-black-1024x717.png', // BYD Atto 3
    44: 'https://bydchaengwatthana.com/wp-content/uploads/2023/09/byd-seal-wallpaper-white2-1024x449.png', // BYD Seal
    43: 'https://img.icarcdn.com/autospinn/body/000000528487_b142ab0a_44ee_4f63_8d7f_9cdf8933b1fd.png', // TESLA MODEL 3 2024

    // Mini Series
    34: 'https://img.pcauto.com/model/images/touPic/th/Mini-Countryman_1309.png', // Mini Cooper Countryman

    // Hyundai Series
    33: 'https://www.headlightmag.com/hlmwp/wp-content/uploads/2022/03/Hyundai-Staria-2022-01.jpeg', // Hyndai Staria
    32: 'https://api.hwcapis.com:12443/PRD.VDS.API.CAR/Media/view/87cf20985d0c4e4390d043a4bc18c6c6', // Hyndai H1

    // Tank Series
    31: 'https://api.gwmmotormall.com/storage/content/tank300-p2u-Orange.png', // Tank 300

    // Haval Series
    30: 'https://newretailwebsite.s3.ap-southeast-1.amazonaws.com/public/images/h6/h6-2.png', // Haval H6

    // MG Series
    29: 'https://mgautogallerygroup.com/wp-content/uploads/2022/08/New-MG-VS-X-White-Black-Top-1.png', // MG Vs (ใช้รูป default เนื่องจากไม่มี image_path)
    28: 'https://www.checkraka.com/uploaded/logo/45/454b433f5bb90b2997d476b541b5f98e.webp', // MG Hs
    27: 'https://itp1.itopfile.com/ImageServer/z_itp_250720218buz/754/0/AllNewMG5-BlackKnightz-z453061371029.webp', // MG 5

    // Isuzu Series
    24: 'https://images.contentstack.io/v3/assets/blt04fb7dc282801dd0/blt95d5d1008250eead/66692ca146a0375d52a26414/mu-x-front-rs-eiger-grey.png?format=pjpg&auto=webp&quality=75', // Isuzu Mu-x

    99: '/cross.jpg',

    // Default image for any car model that doesn't have a specific image
    default: 'https://static.thairath.co.th/media/Dtbezn3nNUxytg04aiKywtdNXHkRjisKZjjdDuqpMJ9COw.jpg'
};

// Function to get car image by model ID
export const getCarImage = (carModelId) => {
    return carModelImages[carModelId] || carModelImages.default;
};

// Additional images for car galleries
export const getCarGalleryImages = (carModelId) => {
    const mainImage = getCarImage(carModelId);
    return [
        mainImage,
        // 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=1200&h=800',
        // 'https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&w=1200&h=800',
        // 'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1200&h=800',
        // 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=1200&h=800'
    ];
};

export default carModelImages;
