<!DOCTYPE html>
<html <?php language_attributes(); ?> data-theme="dark">

<head>
    <meta charset="<?php bloginfo('charset'); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <script>
        /* Apply the saved theme before first paint to avoid a flash. */
        (function () {
            try {
                var theme = localStorage.getItem('luxury-theme');
                if (theme === 'light' || theme === 'dark') {
                    document.documentElement.setAttribute('data-theme', theme);
                }
            } catch (e) {}
        })();
    </script>

    <?php wp_head(); ?>
</head>

<body <?php body_class(); ?>>
<header class="site-header">

    <div class="container">

    <div class="header-inner">

        <?php if (has_custom_logo()) : ?>

            <?php the_custom_logo(); ?>

        <?php else : ?>

            <h1 class="site-title">
                <?php bloginfo('name'); ?>
            </h1>

        <?php endif; ?>

        <button class="menu-toggle" aria-label="Toggle navigation">
            ☰
        </button>

    </div>

    <nav class="primary-nav">

        <?php
            wp_nav_menu(
                array(
                    'theme_location' => 'primary'
                )
            );
        ?>

    </nav>

    <button
        type="button"
        class="theme-toggle"
        aria-label="Switch to light theme"
        title="Switch theme"
    >
        <svg class="icon-sun" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="4"/>
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>
        </svg>
        <svg class="icon-moon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
        </svg>
    </button>

    </div>

</header>
