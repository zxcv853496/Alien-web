import React, { useEffect, useRef, useState } from 'react';
import { Box, Container, Grid, Typography, Button, Chip, IconButton, Stack, useMediaQuery } from '@mui/material';
import LaunchIcon from '@mui/icons-material/Launch';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import PauseIcon from '@mui/icons-material/Pause';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import projects from '../../data/projects';

// 首頁輪播的自家產品。新增產品時在這裡加一筆，
// 並在 i18n.js 補上 `<id>.title`、`.desc`、`.points`、`.cta`、`.article`。
const products = [
    { id: 'yuehao', article: 'yuehao-booking-platform' },
    { id: 'tapplay', article: 'tapplay-web-game-portal' },
    { id: 'pickleball', article: 'pickleball-web-game' },
]
    .map((item) => ({ ...projects.find((p) => p.id === item.id), ...item }))
    .filter((item) => item.url);

const AUTOPLAY_MS = 7000;
const SWIPE_PX = 50;

const ProductSlide = ({ product }) => {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const points = t(`${product.id}.points`).split(',');

    return (
        <Grid container spacing={6} alignItems="center">
            <Grid size={{ xs: 12, md: 6 }}>
                <Chip label={t('products.badge')} color="primary" size="small" sx={{ mb: 2, fontWeight: 'bold' }} />
                <Typography variant="h4" component="h2" fontWeight="bold" gutterBottom>
                    {t(`${product.id}.title`)}
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.8, mb: 3 }}>
                    {t(`${product.id}.desc`)}
                </Typography>
                <Stack spacing={1.5} sx={{ mb: 4 }}>
                    {points.map((p) => (
                        <Stack key={p} direction="row" spacing={1} alignItems="center">
                            <CheckCircleIcon color="primary" fontSize="small" />
                            <Typography variant="body1">{p}</Typography>
                        </Stack>
                    ))}
                </Stack>
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                    <Button
                        variant="contained"
                        size="large"
                        endIcon={<LaunchIcon />}
                        href={product.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        sx={{ borderRadius: '50px', px: 4, textTransform: 'none' }}
                    >
                        {t(`${product.id}.cta`)}
                    </Button>
                    <Button
                        variant="outlined"
                        size="large"
                        onClick={() => { navigate(`/articles/${product.article}`); window.scrollTo({ top: 0 }); }}
                        sx={{ borderRadius: '50px', px: 4 }}
                    >
                        {t(`${product.id}.article`)}
                    </Button>
                </Stack>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
                <Box
                    component="img"
                    src={product.image}
                    alt={t(`${product.id}.title`)}
                    sx={{
                        display: 'block',
                        width: '100%',
                        aspectRatio: '1920 / 1000',
                        objectFit: 'cover',
                        objectPosition: 'top',
                        borderRadius: '16px',
                        boxShadow: '0 12px 24px rgba(21, 101, 192, 0.2)',
                    }}
                />
            </Grid>
        </Grid>
    );
};

const ProductCarousel = () => {
    const { t } = useTranslation();
    const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
    const [index, setIndex] = useState(0);
    const [paused, setPaused] = useState(false);
    const [hovered, setHovered] = useState(false);
    const [focused, setFocused] = useState(false);
    const touchStart = useRef(null);
    const count = products.length;
    const playing = count > 1 && !paused && !hovered && !focused && !reduceMotion;

    // index 也是相依項目：手動切換後重新計時，不會馬上又被換掉
    useEffect(() => {
        if (!playing) return undefined;
        const timer = setTimeout(() => setIndex((i) => (i + 1) % count), AUTOPLAY_MS);
        return () => clearTimeout(timer);
    }, [playing, index, count]);

    if (count === 0) return null;

    const go = (step) => setIndex((i) => (i + step + count) % count);

    const onTouchEnd = (e) => {
        if (!touchStart.current) return;
        const dx = e.changedTouches[0].clientX - touchStart.current.x;
        const dy = e.changedTouches[0].clientY - touchStart.current.y;
        touchStart.current = null;
        if (count > 1 && Math.abs(dx) > SWIPE_PX && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
    };

    return (
        <Box
            id="products"
            component="section"
            aria-roledescription="carousel"
            aria-label={t('products.badge')}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onFocus={(e) => setFocused(e.target.matches(':focus-visible'))}
            onBlur={() => setFocused(false)}
            sx={{ py: 8, bgcolor: '#e3f2fd' }}
        >
            <Container maxWidth="lg">
                <Box
                    onTouchStart={(e) => { touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }}
                    onTouchEnd={onTouchEnd}
                    // 左右留白給陰影，避免被 overflow 切掉
                    sx={{ overflow: 'hidden', mx: -3, touchAction: 'pan-y' }}
                >
                    <Box
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            transform: `translateX(-${index * 100}%)`,
                            transition: reduceMotion ? 'none' : 'transform 0.5s ease',
                        }}
                    >
                        {products.map((product, i) => (
                            <Box
                                key={product.id}
                                role="group"
                                aria-roledescription="slide"
                                aria-label={`${i + 1} / ${count}`}
                                inert={i !== index}
                                sx={{ flex: '0 0 100%', minWidth: 0, px: 3, pb: 5 }}
                            >
                                <ProductSlide product={product} />
                            </Box>
                        ))}
                    </Box>
                </Box>

                {count > 1 && (
                    <Stack direction="row" spacing={1} alignItems="center" justifyContent="center">
                        <IconButton onClick={() => go(-1)} aria-label={t('products.prev')} color="primary">
                            <ChevronLeftIcon />
                        </IconButton>
                        {products.map((product, i) => (
                            <Box
                                key={product.id}
                                component="button"
                                type="button"
                                onClick={() => setIndex(i)}
                                aria-label={t(`${product.id}.title`)}
                                aria-current={i === index ? 'true' : undefined}
                                sx={{
                                    p: 1,
                                    border: 0,
                                    bgcolor: 'transparent',
                                    cursor: 'pointer',
                                    '&::before': {
                                        content: '""',
                                        display: 'block',
                                        height: 10,
                                        width: i === index ? 28 : 10,
                                        borderRadius: 5,
                                        bgcolor: i === index ? 'primary.main' : '#90caf9',
                                        transition: 'width 0.3s',
                                    },
                                }}
                            />
                        ))}
                        <IconButton onClick={() => go(1)} aria-label={t('products.next')} color="primary">
                            <ChevronRightIcon />
                        </IconButton>
                        {!reduceMotion && (
                            <IconButton
                                onClick={() => setPaused((p) => !p)}
                                aria-label={t(paused ? 'products.play' : 'products.pause')}
                                color="primary"
                                size="small"
                            >
                                {paused ? <PlayArrowIcon fontSize="small" /> : <PauseIcon fontSize="small" />}
                            </IconButton>
                        )}
                    </Stack>
                )}
            </Container>
        </Box>
    );
};

export default ProductCarousel;
