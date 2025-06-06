import { useQuery } from "@tanstack/react-query";
import React from "react";
import { StatsService } from "../../../shared/services";

export const useGetStatProduct = () => {
  const getStatProduct = useQuery({
		queryFn: () => StatsService.getStatProduct(),
		queryKey: ['getStatProduct', ],
		retry: 0,
		select: ({ data }) => data
	});
  return getStatProduct
};
