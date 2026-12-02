
type  periodType = {
    startDate: string,
    endDate: string
}
type previousPeriod = periodType[]

type reqAuthBodyType = {email: string, password: string, username?: string, id?: string, role?: string};

export type {periodType, previousPeriod, reqAuthBodyType}