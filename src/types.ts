export type Shop = {
    id: number;
    name: string;
    address: string;
};

export type TeaSort =
    | "Шу Пуэр"
    | "Шен Пуэр"
    | "Улун"
    | "Красный"
    | "Жёлтый"
    | "Зелёный"
    | "Белый";

export const teaSortOptions: TeaSort[] = [
    "Шу Пуэр",
    "Шен Пуэр",
    "Улун",
    "Красный",
    "Жёлтый",
    "Зелёный",
    "Белый"
];

export type TeaItem = {
    id: number;
    shopId: number;
    name: string;
    description: string;
    sort: TeaSort;
    price: number;
};
