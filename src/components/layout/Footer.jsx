import React from 'react';
import { Box, Typography, Container, Link } from '@mui/material';
import { useTranslation } from 'react-i18next';
import logoOnLight from '../../assets/logo-on-light.svg';

const Footer = () => {
    const { t } = useTranslation();

    return (
        <Box
            component="footer"
            sx={{
                py: 3,
                px: 2,
                mt: 'auto',
                backgroundColor: (theme) =>
                    theme.palette.mode === 'light'
                        ? theme.palette.grey[200]
                        : theme.palette.grey[800],
            }}
        >
            <Container maxWidth="sm">
                <Box component="img" src={logoOnLight} alt={t('nav.title')} sx={{ display: 'block', width: 150, mx: 'auto', mb: 1.5 }} />
                <Typography variant="body2" align="center" color="primary" sx={{ mb: 1, fontWeight: 'bold' }}>
                    {t('footer.contactLabel')}: zxcv853496@gmail.com
                </Typography>
                <Typography variant="body2" color="text.secondary" align="center">
                    {t('footer.rights')}
                </Typography>
            </Container>
        </Box>
    );
};

export default Footer;
