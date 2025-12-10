import { commonAPI } from "./commonapi"

export const completeSaleAPI = async (data, header) => {
    return await commonAPI('post', '/sale/complete-sale', data, header)
}
