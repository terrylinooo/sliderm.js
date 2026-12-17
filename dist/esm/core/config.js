/**
 * Here are the deafult settings of the built-in features.
 * The detailed settings for the features has a prefix string "_" with them.
 */
const config = {
    /**
     * Display the arrow buttons.
     */
    arrow: true,
    /**
     * Display the pagination, dot, dot, dots.
     */
    pagination: true,
    /**
     * Display the spinner when loading the slider.
     */
    spinner: true,
    /**
     * Slide column group or just single column group.
     */
    grouping: false,
    /**
     * Transform the slider into a carousel.
     */
    loop: true,
    /**
     * Preview a part of the previous and next item.
     */
    preview: false,
    /**
     * Make the slider responsive.
     */
    breakpoint: true,
    /**
     * Add support for mobile devices to touch left and right swipe.
     */
    touch: true,
    /**
     * Autoplay the carousel.
     */
    autoplay: false,
    /**
     * How many items per view
     */
    columns: 4,
    /**
     * The duration of transition.
     */
    duration: 1000,
    /**
     * The spacing between each item.
     */
    spacing: 10,
    /**
     * Align the slide items vertically.
     * Expected value: top | center | bottom
     */
    align: 'center',
    /**
     * How to change the slides. They move by default. The other effects need an extension, and
     * without it or with an unknown name, the slides move as well.
     */
    effect: 'slide',
    /**
     * Show the photos in full size. It needs an extension.
     */
    lightbox: false,
    /**
     * Install the customized functional modules and view components.
     * Each extension is a named function, an anonymous function is not acceptable here.
     *
     * An extension is identified as a view component if an option's key is fit to
     * the function's name, otherwise as a functional module.
     */
    extensions: [],
    /**
     * The customized options for arrow buttons.
     */
    _arrow: {
        /**
         * The arrow icon's color.
         */
        color: '#ffffff',
        /**
         * The background color of the arrow's container.
         */
        bgColor: '#000000',
        /**
         * The opacity of the arrow's container.
         */
        opacity: 0.5,
        /**
         * The size of the arrow icons.
         * Expected value: 13 - 28
         */
        size: 16,
        /**
         * The shape of the arrow icon.
         * Expected value: circle | square | none
         */
        shape: 'circle',
        /**
         * The bold of the arrow icon.
         * Expected value: 1 | 2 | 3
         */
        bold: 2,
    },
    /**
     * The customized options for the pagination.
     */
    _pagination: {
        /**
         * The border color of the dots.
         */
        color: '#aaaaaa',
        /**
         * The border color of the dot of the current page.
         */
        activeColor: '#00a0a0',
    },
    /**
     * The customized options for Preview.
     */
    _preview: {
        /**
         * The width of the edge of the previous and next items.
         */
        edge: 40,
    },
    /**
     * The customized options for spinner.
     */
    _spinner: {
        /**
         * The color of the spinner.
         */
        color: '#1cbbb4',
    },
    /**
     * The customized options for responsive.
     */
    _breakpoint: {
        /**
         * The breakpoints used to change the columns in visible area of the slider.
         * To disable the breakpoint, set it to false.
         */
        columns: {
            4: false,
            3: 960,
            2: 768,
            1: 420,
        },
    },
    /**
     * The customized options for touch.
     */
    _touch: {
        /**
         * The minimum distance traveled to be considered a swipe.
         *
         * In pixels.
         */
        threshold: 10,
        /**
         * The maximum time spent to be considered a swipe.
         *
         * In milliseconds.
         */
        duration: 300,
    },
    /**
     * The customized options for autoplay.
     */
    _autoplay: {
        /**
         * The direction that slider items will move on.
         */
        direction: 'right',
        /**
         * The time to stay and then play the next.
         *
         * In milliseconds.
         */
        duration: 5000,
    },
    /**
     * The customized options for the effects.
     */
    _effect: {
        /**
         * With several columns, change each slide on its own, or the whole row as one picture.
         * Expected value: slide | row
         */
        target: 'slide',
        /**
         * How much later the last slide starts than the first one, as a part of the duration.
         * Expected value: 0 - 0.9
         */
        stagger: 0.4,
    },
    /**
     * The customized options for the lightbox.
     */
    _lightbox: {
        /**
         * What opens it: a click on the photo, or on a button in its bottom right corner.
         * Expected value: image | button
         */
        trigger: 'image',
        /**
         * Display the captions of the photos.
         */
        caption: true,
    },
    /**
     * The texts for screen readers. Translate them if your site is not in English.
     * The placeholders {index} and {total} are replaced with numbers.
     */
    _labels: {
        /**
         * The name of the slider, unless your HTML already has an aria-label or aria-labelledby.
         */
        carousel: 'Carousel',
        /**
         * The name of a slide, unless your HTML already has one.
         */
        slide: 'Slide {index} of {total}',
        /**
         * The previous button.
         */
        previous: 'Previous slide',
        /**
         * The next button.
         */
        next: 'Next slide',
        /**
         * The group of the pagination dots.
         */
        pagination: 'Pagination',
        /**
         * A pagination dot.
         */
        page: 'Go to page {index}',
    },
};
export default config;
