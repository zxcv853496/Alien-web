import React from 'react';
import { Box, Container, Grid, Typography, Card, CardContent, CardActions, CardMedia, Button, Chip, Stack } from '@mui/material';
import LaunchIcon from '@mui/icons-material/Launch';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import { useTranslation } from 'react-i18next';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion'; // eslint-disable-line no-unused-vars
import PageHero from '../layout/PageHero';
import projects from '../../data/projects';

const pick = (field, lang) => {
    if (!field || typeof field === 'string') return field;
    return field[lang] || field['zh-TW'] || field.en;
};

const ProjectCard = ({ project, delay }) => {
    const { t, i18n } = useTranslation();
    const lang = i18n.language === 'en' ? 'en' : 'zh-TW';
    const name = pick(project.name, lang);
    const statusLabel = project.status ? t(`works.status.${project.status}`) : null;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay }}
            style={{ height: '100%' }}
        >
            <Card sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                borderRadius: '16px',
                overflow: 'hidden',
                boxShadow: '0 10px 30px rgba(21, 101, 192, 0.12)',
                transition: 'transform 0.3s, box-shadow 0.3s',
                '&:hover': { transform: 'translateY(-6px)', boxShadow: '0 16px 40px rgba(21, 101, 192, 0.2)' },
            }}>
                {project.image ? (
                    <CardMedia component="img" height="200" image={project.image} alt={name} sx={{ objectFit: 'cover', objectPosition: 'top' }} />
                ) : (
                    <Box sx={{
                        height: 200,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: 'linear-gradient(135deg, #1565c0 0%, #42a5f5 100%)',
                        color: 'white',
                    }}>
                        <Typography variant="h3" fontWeight="800" sx={{ textShadow: '0px 4px 10px rgba(0,0,0,0.2)' }}>
                            {name}
                        </Typography>
                    </Box>
                )}
                <CardContent sx={{ flexGrow: 1 }}>
                    <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                        <Typography variant="h5" component="h2" fontWeight="bold">
                            {name}
                        </Typography>
                        {statusLabel && (
                            <Chip label={statusLabel} size="small" color={project.status === 'new' ? 'secondary' : 'primary'} />
                        )}
                    </Stack>
                    <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.8, mb: 2 }}>
                        {pick(project.description, lang)}
                    </Typography>
                    <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
                        {(project.tags || []).map((tag) => (
                            <Chip key={tag} label={tag} size="small" variant="outlined" />
                        ))}
                    </Stack>
                </CardContent>
                <CardActions sx={{ px: 2, pb: 2 }}>
                    <Button
                        variant="contained"
                        endIcon={project.url ? <LaunchIcon /> : null}
                        href={project.url || undefined}
                        target="_blank"
                        rel="noopener noreferrer"
                        disabled={!project.url}
                        sx={{ borderRadius: '20px', fontWeight: 'bold', textTransform: 'none', px: 3 }}
                    >
                        {project.url ? t('works.visit') : t('works.comingSoon')}
                    </Button>
                </CardActions>
            </Card>
        </motion.div>
    );
};

const WorksPage = () => {
    const { t } = useTranslation();

    return (
        <Box>
            <Helmet>
                <title>{t('works.meta.title')}</title>
                <meta name="description" content={t('works.meta.description')} />
                <meta property="og:title" content={t('works.meta.title')} />
            </Helmet>
            <PageHero
                title={t('works.hero.title')}
                subtitle={t('works.hero.subtitle')}
                small
            />
            <Box sx={{ py: 8, bgcolor: 'background.default' }}>
                <Container maxWidth="lg">
                    <Grid container spacing={4} justifyContent="center">
                        {projects.map((project, index) => (
                            <Grid key={project.id} size={{ xs: 12, sm: 6, md: 4 }}>
                                <ProjectCard project={project} delay={0.1 * index} />
                            </Grid>
                        ))}
                        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                            <Card sx={{
                                height: '100%',
                                minHeight: 300,
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                textAlign: 'center',
                                p: 3,
                                borderRadius: '16px',
                                border: '2px dashed',
                                borderColor: 'primary.light',
                                bgcolor: 'transparent',
                                boxShadow: 'none',
                            }}>
                                <AutoAwesomeIcon sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
                                <Typography variant="h6" fontWeight="bold" gutterBottom>
                                    {t('works.more.title')}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    {t('works.more.desc')}
                                </Typography>
                            </Card>
                        </Grid>
                    </Grid>
                </Container>
            </Box>
        </Box>
    );
};

export default WorksPage;
