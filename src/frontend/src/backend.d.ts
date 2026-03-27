import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Car {
    id: bigint;
    era: string;
    name: string;
    team: string;
    year: bigint;
    description: string;
    achievements: string;
    topSpeed: string;
    horsepower: string;
    engineSpec: string;
}
export interface backendInterface {
    getCarById(id: bigint): Promise<Car | null>;
    getCars(): Promise<Array<Car>>;
    getCarsByEra(era: string): Promise<Array<Car>>;
}
