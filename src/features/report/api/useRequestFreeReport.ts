import { useMutation } from '@tanstack/react-query';
import { TReport } from '../../../shared/services/types';
import { AxiosResponse } from 'axios';
import ReportService from '../../../shared/services/report.service';


interface RequestFreeReportParams {
  inn: string;
  email: string;
}

export const useRequestFreeReport = () => {
  const createFreeReport =  useMutation({
    mutationFn: (data: TReport.CreateReport) => ReportService.requestFreeReport(data),
    onSuccess: (response) => {
      console.log('Free report requested successfully:', response.data);
    },
    onError: (error: Error) => {
      console.error('Error requesting free report:', error);
    }
  });

  return { createFreeReport }
};