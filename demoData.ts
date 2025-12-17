// demoData.ts
// 这里集中管理演示病例的图片数据。
// 您可以将下面的链接替换为您自己的图片链接（URL），
// 替换后，在第一步点击“一键提取”即可看到您的图片。

export const DEMO_CASE_DATA = {
    // 面部照片 (Face) - 用于分析垂直距离 (VDO) 和面部对称性
    face: "https://tuchuang.voooe.cn/images/2025/12/17/80628869033442773222c085f3aa7b5c.png", 
    
    // 口内照 (Oral) - 用于分析牙齿磨损、缺失和咬合情况
    oral: "https://tuchuang.voooe.cn/images/2025/12/17/596f4abe2fb3fd0710ce401d772bb37e.png",
    
    // 全景片 (Panoramic) - 用于分析牙周骨吸收、根尖病变等
    panoramic: "https://tuchuang.voooe.cn/images/2025/12/16/c90711eee5ef19711038036cf5193e74.jpg",
    
    // 其他影像 (可选，如有链接可填入)
    cbct: null, 
    lateral: null,
    periapical: null
};

// 顶部导航栏 Logo 配置
// 请在此处填入您的 Logo 图片链接
export const APP_LOGOS = {
    // 左侧第一个 Logo (例如：医院 Logo)
    logo1: "https://tuchuang.voooe.cn/images/2025/12/17/_20251216111135_258_904.png", 
    
    // 右侧第二个 Logo (例如：产品或合作方 Logo)
    logo2: "https://tuchuang.voooe.cn/images/2025/12/17/LOGO7b25bb63ee5ecc06.png"
};
