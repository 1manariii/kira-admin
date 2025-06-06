import { axiosInstance } from '../api';
import { getReferralUrl } from '../api/config';

const ReferralService = {
	async getUrl() {
		const response = await axiosInstance.get<string>(getReferralUrl(`/url`));
		return response;
	}
};

export default ReferralService;
