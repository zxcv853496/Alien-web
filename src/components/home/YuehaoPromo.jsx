import React from 'react';
import { Box, Container, Grid, Typography, Button, Chip, Stack } from '@mui/material';
import LaunchIcon from '@mui/icons-material/Launch';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import projects from '../../data/projects';

const yuehao = projects.find((p) => p.id === 'yuehao');

const YuehaoPromo = () => {
    const { t } = useTranslation();
    const navigate = useNavigate();
    if (!yuehao) return null;
    const points = t('yuehao.points').split(',');

    return (
        <Box id="yuehao" sx={{ py: 8, bgcolor: '#e3f2fd' }}>
            <Container maxWidth="lg">
                <Grid container spacing={6} alignItems="center">
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Chip label={t('yuehao.badge')} color="primary" size="small" sx={{ mb: 2, fontWeight: 'bold' }} />
                        <Typography variant="h4" component="h2" fontWeight="bold" gutterBottom>
                            {t('yuehao.title')}
                        </Typography>
                        <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.8, mb: 3 }}>
                            {t('yuehao.desc')}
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
                                href={yuehao.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                sx={{ borderRadius: '50px', px: 4 }}
                            >
                                {t('yuehao.cta')}
                            </Button>
                            <Button
                                variant="outlined"
                                size="large"
                                onClick={() => { navigate('/articles/yuehao-booking-platform'); window.scrollTo({ top: 0 }); }}
                                sx={{ borderRadius: '50px', px: 4 }}
                            >
                                {t('yuehao.article')}
                            </Button>
                        </Stack>
                    </Grid>
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Box
                            component="img"
                            src={yuehao.image}
                            alt={t('yuehao.title')}
                            sx={{ width: '100%', borderRadius: '16px', boxShadow: '0 20px 40px rgba(21, 101, 192, 0.2)' }}
                        />
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
};

export default YuehaoPromo;
