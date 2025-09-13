// src/constants/navItems.ts

export type NavItem = {
    label: string;
    id: string;
};

export const NAV_ITEMS: { label: string; id?: string; href?: string }[] = [
    { label: "Home", id: "/" },
    { label: "About", id: "about" },
    { label: "Services", id: "services" },
    { label: "Roadmap", id: "roadmap" },
    { label: "Contact", id: "contact" },
];

export const ROADMAP_DATA: { title: string; data: string; list: string[], step: number }[] = [
    {
        title: "Phase One",
        data: "(July–September 2023)",
        list: [
            "Launch of bridge",
            "Official token release TDOG",
            "Pegged value starts from one USD",
            "Wallet integration",
        ],
        step: 1,
    },
    {
        title: "Phase Two",
        data: "(September–October 2023)",
        list: [
            "Community voting on yield rates",
            "Launch of first staking pools",
            "Creation of Holder Club",
        ],
        step: 2
    },
    {
        title: "Phase Three",
        data: "(November 2023)",
        list: [
            "Market expansion",
            "NFT + farming campaigns",
            "Partnerships with DeFi protocols",
        ],
        step: 3,
    },
]
