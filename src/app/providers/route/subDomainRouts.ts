// import { routerId } from '../../../kira_id/app/providers/route';
// import { routerReport } from '../../../kira_report/app/providers/route';
// import { routerVPN } from '../../../kira_vpn/app/providers/route';
import { routerMain } from './index'

export const subDomainRouts = [
  {
    subdomain: '',
    app: routerMain,
    main: true,
  },
  // {
  //   subdomain: 'vpn',
  //   app: routerVPN,
  //   main: false,
  // },
  // {
  //   subdomain: 'dosie',
  //   app: routerReport,
  //   main: false,
  // },

  // {
  //   subdomain: 'id',
  //   app: routerId,
  //   main: false,
  // },
]
