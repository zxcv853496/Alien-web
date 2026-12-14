import React from 'react';
import Hero from './Hero';
import Audience from './Audience';
import ProductCarousel from './ProductCarousel';
import Process from './Process';
import WhyChooseUs from './WhyChooseUs';
import Pricing from './Pricing';
import Contact from './Contact';
import { Box } from '@mui/material';

import { Helmet } from 'react-helmet-async';

const Home = () => {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "WebDesignCompany",
        "name": "Alien AntiGravity Web Design",
        "image": "https://www.xn--boqs94em30a.tw/og-image.jpg",
        "url": "https://www.xn--boqs94em30a.tw/",
        "telephone": "+886-978-966-582",
        "address": {
            "@type": "PostalAddress",
            "addressLocality": "Taipei",
            "addressCountry": "TW"
        },
        "priceRange": "$$",
        "openingHoursSpecification": {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            "opens": "09:00",
            "closes": "18:00"
        }
    };

    return (
        <Box>
            <Helmet>
                <title>Alien AI Studio | 網頁設計・一頁式銷售頁・預約系統</title>
                <meta name="description" content="Alien AI Studio 幫個人工作者、小店和中小企業做網站：一頁式銷售頁、形象官網、預約系統與客製化平台。價格公開，最快 3 天上線。" />
                <meta property="og:type" content="website" />
                <meta property="og:title" content="Alien AI Studio | 網頁設計・一頁式銷售頁・預約系統" />
                <meta property="og:description" content="價格公開，最快 3 天上線。幫個人工作者、小店和中小企業做會接生意的網站。" />
                <meta property="og:url" content="https://www.xn--boqs94em30a.tw/" />
                <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
            </Helmet>
            <Hero />
            <Audience />
            <WhyChooseUs />
            <ProductCarousel />
            <Pricing />
            <Process />
            <Contact />
        </Box>
    );
};

export default Home;
