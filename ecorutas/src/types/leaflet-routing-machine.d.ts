declare module 'leaflet-routing-machine' {
  import * as L from 'leaflet';

  namespace Routing {
    function control(options: any): L.Control;
    function osrmv1(options?: any): any;
  }

  export default Routing;
}
