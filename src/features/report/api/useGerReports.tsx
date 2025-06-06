import { useQuery } from '@tanstack/react-query';
import ReportService from '../../../shared/services/report.service';
import { TReport } from '../../../shared/services/types';

export const useGerReports = (filter: TReport.FindCompany) => {
	return useQuery({
		queryFn: () => ReportService.getList(filter),
		queryKey: ['get report list', filter],
		select: ({ data }) => data,
		enabled: !!filter.query,
		retry: 0
	});
};
