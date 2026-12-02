import type {previousPeriod} from "./types";

export type localUserFile = previousPeriod;

export type updateAction = 'update'| 'delete' | 'file';

export type isActiveReturn = {
    startDate: string, 
    endDate: string,
    canBleed: boolean,
    isBleeding: boolean
}

export type returnType = {
        isVaild: boolean|undefined,
        data: localUserFile|null|undefined
    }