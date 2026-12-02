type  periodType = {
    startDate: string,
    endDate: string
};
type previodPeriodType = periodType[]

type reqAuthBodyType = {email: string, password: string, username?: string, id?: string, role?: string};

type localBodyType = periodType[]

export type {previodPeriodType, periodType, reqAuthBodyType, localBodyType}