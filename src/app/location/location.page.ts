import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import * as L from 'leaflet';

@Component({
  selector: 'app-location',
  templateUrl: './location.page.html',
  styleUrls: ['./location.page.scss'],
  standalone: false,
})
export class LocationPage implements OnInit {
  lat:number=0
  lon:number=0

  map: any;
  markerLokasi:any;
  cabang = [
    { nama: 'Cabang Pusat', alamat: 'Jl. Tunjungan No. 1, Surabaya',
      jam: '08.00 - 21.00', lat: -7.2620, lon: 112.7390 },
    { nama: 'Cabang Timur', alamat: 'Jl. Raya Kalirungkut No. 10, Surabaya',
      jam: '09.00 - 20.00', lat: -7.3200, lon: 112.7680 }
  ];
  initializeMap() {
    // Create a map centered at a specific location 
    this.map = L.map('map').setView([this.lat, this.lon], 13);
   // Add a gmap street tile layer (you may use other providers, like bing OpenStreetMap, mapbox, etc.. )
    const googleStreets = L.tileLayer(
      'http://{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}',
      { maxZoom: 20, subdomains: ['mt0', 'mt1', 'mt2', 'mt3'] }
    );
    var markerIcon = L.icon({
      iconUrl: 'https://toppng.com/uploads/preview/in-location-map-icon-navigation-symbol-ma-google-maps-marker-blue-11562916561qaf3tyejum.png', iconSize: [50, 50],
      iconAnchor: [25, 50],
    });
  this.markerLokasi = L.marker([this.lat, this.lon], { icon: markerIcon })

    for (const c of this.cabang) {
      L.marker([c.lat, c.lon], { icon: markerIcon })
        .addTo(this.map)
        .bindPopup(
          `<b>${c.nama}</b><br>${c.alamat}<br>Jam operasional: ${c.jam}`
        );
    }
  this.markerLokasi.addTo(this.map);

    googleStreets.addTo(this.map)
  }
  getCoordinates() {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        this.lat = position.coords.latitude;
        this.lon = position.coords.longitude;
        this.initializeMap();
        this.cdr.markForCheck();
      },
        (error) => {
          console.error('Error getting location', error);
        }
      );
    } else {
      console.error('Geolocation is not supported in this browser.');
    }
  }
  


  constructor(private cdr: ChangeDetectorRef) { }

  ngOnInit() {
    this.getCoordinates()
  }

}
