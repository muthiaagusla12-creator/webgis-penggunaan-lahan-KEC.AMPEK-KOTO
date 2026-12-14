var wms_layers = [];


        var lyr_ESRIStandard_0 = new ol.layer.Tile({
            'title': 'ESRI Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}'
            })
        });

        var lyr_ESRIOcean_1 = new ol.layer.Tile({
            'title': 'ESRI Ocean',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://services.arcgisonline.com/ArcGIS/rest/services/Ocean/World_Ocean_Base/MapServer/tile/{z}/{y}/{x}'
            })
        });

        var lyr_GoogleSatellite_2 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });

        var lyr_ESRIShadedRelief_3 = new ol.layer.Tile({
            'title': 'ESRI Shaded Relief',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Shaded_Relief/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_tutupanlahan_4 = new ol.format.GeoJSON();
var features_tutupanlahan_4 = format_tutupanlahan_4.readFeatures(json_tutupanlahan_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_tutupanlahan_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_tutupanlahan_4.addFeatures(features_tutupanlahan_4);
var lyr_tutupanlahan_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_tutupanlahan_4, 
                style: style_tutupanlahan_4,
                popuplayertitle: 'tutupan lahan',
                interactive: true,
    title: 'tutupan lahan<br />\
    <img src="styles/legend/tutupanlahan_4_0.png" /> empang<br />\
    <img src="styles/legend/tutupanlahan_4_1.png" /> hutan<br />\
    <img src="styles/legend/tutupanlahan_4_2.png" /> kebun<br />\
    <img src="styles/legend/tutupanlahan_4_3.png" /> ladang<br />\
    <img src="styles/legend/tutupanlahan_4_4.png" /> lahan kosong<br />\
    <img src="styles/legend/tutupanlahan_4_5.png" /> permukiman<br />\
    <img src="styles/legend/tutupanlahan_4_6.png" /> sawah<br />\
    <img src="styles/legend/tutupanlahan_4_7.png" /> sawah tadah hujan<br />\
    <img src="styles/legend/tutupanlahan_4_8.png" /> semak belukar<br />\
    <img src="styles/legend/tutupanlahan_4_9.png" /> sungai<br />\
    <img src="styles/legend/tutupanlahan_4_10.png" /> <br />' });

lyr_ESRIStandard_0.setVisible(true);lyr_ESRIOcean_1.setVisible(true);lyr_GoogleSatellite_2.setVisible(true);lyr_ESRIShadedRelief_3.setVisible(true);lyr_tutupanlahan_4.setVisible(true);
var layersList = [lyr_ESRIStandard_0,lyr_ESRIOcean_1,lyr_GoogleSatellite_2,lyr_ESRIShadedRelief_3,lyr_tutupanlahan_4];
lyr_tutupanlahan_4.set('fieldAliases', {'id': 'id', 'jenis tutu': 'jenis tutu', 'nilai CP': 'nilai CP', });
lyr_tutupanlahan_4.set('fieldImages', {'id': 'TextEdit', 'jenis tutu': 'TextEdit', 'nilai CP': 'TextEdit', });
lyr_tutupanlahan_4.set('fieldLabels', {'id': 'no label', 'jenis tutu': 'inline label - always visible', 'nilai CP': 'no label', });
lyr_tutupanlahan_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});