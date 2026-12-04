import React from 'react';
import { Box, Container, Grid, Typography, Card, CardContent, CardActions, Button } from '@mui/material';
import StorefrontIcon from '@mui/icons-material/Storefront';
import BusinessIcon from '@mui/icons-material/Business';
import AppsIcon from '@mui/icons-material/Apps';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion'; // eslint-disable-line no-unused-vars

const groups = [
    { key: 'solo', icon: <StorefrontIcon />, link: '/pricing' },
    { key: 'sme', icon: <BusinessIcon />, link: '/pricing' },
    { key: 'startup', icon: <AppsIcon />, link: '/contact' },
];

const Audience = () => {
    const { t } = useTranslation();
    const navigate = useNavigate();

    const go = (path) => {
        navigate(path);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <Box id="audience" sx={{ py: 8, bgcolor: 'background.default' }}>
            <Container maxWidth="lg">
                <Box textAlign="center" mb={6}>
                    <Typography variant="h3" component="h2" gutterBottom sx={{ fontWeight: 'bold' }}>
                        {t('audience.title')}
                    </Typography>
                    <Typography variant="h6" color="text.secondary" sx={{ fontWeight: 400 }}>
                        {t('audience.subtitle')}
                    </Typography>
                </Box>
                <Grid container spacing={4}>
                    {groups.map((g, i) => (
                        <Grid key={g.key} size={{ xs: 12, md: 4 }}>
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                                style={{ height: '100%' }}
                            >
                                <Card sx={{
                                    height: '100%',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    borderRadius: '16px',
                                    p: 1,
                                    boxShadow: '0 10px 30px rgba(21, 101, 192, 0.12)',
                                    transition: 'transform 0.3s',
                                    '&:hover': { transform: 'translateY(-6px)' },
                                }}>
                                    <CardContent sx={{ flexGrow: 1 }}>
                                        <Box sx={{
                                            width: 56, height: 56, mb: 2, borderRadius: '50%',
                                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            color: 'white', background: 'linear-gradient(45deg, #1565c0, #42a5f5)',
                                            '& svg': { fontSize: 30 },
                                        }}>
                                            {g.icon}
                                        </Box>
                                        <Typography variant="h5" component="h3" fontWeight="bold" gutterBottom>
                                            {t(`audience.${g.key}.title`)}
                                        </Typography>
                                        <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.8, mb: 2 }}>
                                            {t(`audience.${g.key}.desc`)}
                                        </Typography>
                                        <Typography variant="body2" fontWeight="bold" color="primary.main">
                                            {t(`audience.${g.key}.recommend`)}
                                        </Typography>
                                    </CardContent>
                                    <CardActions sx={{ px: 2, pb: 2 }}>
                                        <Button endIcon={<ArrowForwardIcon />} onClick={() => go(g.link)}>
                                            {t(`audience.${g.key}.cta`)}
                                        </Button>
                                    </CardActions>
                                </Card>
                            </motion.div>
                        </Grid>
                    ))}
                </Grid>
            </Container>
        </Box>
    );
};

export default Audience;
