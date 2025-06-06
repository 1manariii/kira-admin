import { useMutation } from '@tanstack/react-query';
import ReportService from '../../../shared/services/report.service';
import { TReport } from '../../../shared/services/types';

export const useReportActions = () => {
	const createReport = useMutation({
		mutationFn: (data: TReport.CreateReport) => ReportService.createOrder(data),
		mutationKey: ['create report order'],
		onSuccess: ({ data }) => {
			return data;
		}
	});
	return { createReport };
};
