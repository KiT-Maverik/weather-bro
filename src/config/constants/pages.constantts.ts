export interface PageMeta {
    title: string;
    href: string;
}

export const page = {
    forecast: {
        title: "Forecast",
        href: "/"
    },
    history: {
        title: "History",
        href: "/history"
    }
} satisfies {[key: string]: PageMeta};
