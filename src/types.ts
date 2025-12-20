export type User = {
    id: number;
    login: string;
    email: string;
};

export type TeaTypeOption = {
    value: string;
    label: string;
};

export type TeaItem = {
    id: number;
    shopId: number;
    name: string;
    description: string | null;
    teaType: string;
    price: number;
};

export type Shop = {
    id: number;
    name: string;
    address: string;
    teas?: TeaItem[];
};
