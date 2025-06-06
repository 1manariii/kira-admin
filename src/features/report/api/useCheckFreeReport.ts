import { useQuery } from '@tanstack/react-query';
import ReportService from '../../../shared/services/report.service';

export const useCheckFreeReport = () => {
  return useQuery({
    queryFn: () => ReportService.checkFreeAccess(),
    queryKey: ['checkFreeReport'],
    select: (response) => {
        console.log('It is check access account for free report', response.status, response.data);

        console.log('It is respnse status', response.status, response.data);
        return response.status
    },
    retry: 0
  });
};