var wms_layers = [];


        var lyr_OMSStandar_0 = new ol.layer.Tile({
            'title': 'OMS Standar',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_GranSantiago_1 = new ol.format.GeoJSON();
var features_GranSantiago_1 = format_GranSantiago_1.readFeatures(json_GranSantiago_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_GranSantiago_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GranSantiago_1.addFeatures(features_GranSantiago_1);
var lyr_GranSantiago_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GranSantiago_1, 
                style: style_GranSantiago_1,
                popuplayertitle: 'Gran Santiago',
                interactive: false,
                title: '<img src="styles/legend/GranSantiago_1.png" /> Gran Santiago'
            });
var format_ComunadeSantiago_2 = new ol.format.GeoJSON();
var features_ComunadeSantiago_2 = format_ComunadeSantiago_2.readFeatures(json_ComunadeSantiago_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ComunadeSantiago_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ComunadeSantiago_2.addFeatures(features_ComunadeSantiago_2);
var lyr_ComunadeSantiago_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ComunadeSantiago_2, 
                style: style_ComunadeSantiago_2,
                popuplayertitle: 'Comuna de Santiago ',
                interactive: true,
                title: '<img src="styles/legend/ComunadeSantiago_2.png" /> Comuna de Santiago '
            });
var format_RedvialcomunadeSantiago_3 = new ol.format.GeoJSON();
var features_RedvialcomunadeSantiago_3 = format_RedvialcomunadeSantiago_3.readFeatures(json_RedvialcomunadeSantiago_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RedvialcomunadeSantiago_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RedvialcomunadeSantiago_3.addFeatures(features_RedvialcomunadeSantiago_3);
var lyr_RedvialcomunadeSantiago_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RedvialcomunadeSantiago_3, 
                style: style_RedvialcomunadeSantiago_3,
                popuplayertitle: 'Red vial comuna de Santiago',
                interactive: true,
                title: '<img src="styles/legend/RedvialcomunadeSantiago_3.png" /> Red vial comuna de Santiago'
            });
var format_2022santiago_4 = new ol.format.GeoJSON();
var features_2022santiago_4 = format_2022santiago_4.readFeatures(json_2022santiago_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_2022santiago_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_2022santiago_4.addFeatures(features_2022santiago_4);
var lyr_2022santiago_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_2022santiago_4, 
                style: style_2022santiago_4,
                popuplayertitle: '2022 santiago ',
                interactive: true,
    title: '2022 santiago <br />\
    <img src="styles/legend/2022santiago_4_0.png" /> Grave <br />\
    <img src="styles/legend/2022santiago_4_1.png" /> Leves <br />\
    <img src="styles/legend/2022santiago_4_2.png" /> Fallecidos <br />' });
var format_2021santiago_5 = new ol.format.GeoJSON();
var features_2021santiago_5 = format_2021santiago_5.readFeatures(json_2021santiago_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_2021santiago_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_2021santiago_5.addFeatures(features_2021santiago_5);
var lyr_2021santiago_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_2021santiago_5, 
                style: style_2021santiago_5,
                popuplayertitle: '2021 santiago',
                interactive: true,
    title: '2021 santiago<br />\
    <img src="styles/legend/2021santiago_5_0.png" /> Grave <br />\
    <img src="styles/legend/2021santiago_5_1.png" /> Leve <br />\
    <img src="styles/legend/2021santiago_5_2.png" /> Fallecidos <br />' });
var format_2020santiago_6 = new ol.format.GeoJSON();
var features_2020santiago_6 = format_2020santiago_6.readFeatures(json_2020santiago_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_2020santiago_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_2020santiago_6.addFeatures(features_2020santiago_6);
var lyr_2020santiago_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_2020santiago_6, 
                style: style_2020santiago_6,
                popuplayertitle: '2020 santiago',
                interactive: true,
    title: '2020 santiago<br />\
    <img src="styles/legend/2020santiago_6_0.png" /> Leve <br />\
    <img src="styles/legend/2020santiago_6_1.png" /> Grave <br />\
    <img src="styles/legend/2020santiago_6_2.png" /> Fallecidos<br />' });

lyr_OMSStandar_0.setVisible(true);lyr_GranSantiago_1.setVisible(true);lyr_ComunadeSantiago_2.setVisible(true);lyr_RedvialcomunadeSantiago_3.setVisible(true);lyr_2022santiago_4.setVisible(true);lyr_2021santiago_5.setVisible(true);lyr_2020santiago_6.setVisible(true);
var layersList = [lyr_OMSStandar_0,lyr_GranSantiago_1,lyr_ComunadeSantiago_2,lyr_RedvialcomunadeSantiago_3,lyr_2022santiago_4,lyr_2021santiago_5,lyr_2020santiago_6];
lyr_GranSantiago_1.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'shape_leng': 'shape_leng', 'dis_elec': 'dis_elec', 'cir_sena': 'cir_sena', 'cod_comuna': 'cod_comuna', 'codregion': 'codregion', 'st_area_sh': 'st_area_sh', 'st_length_': 'st_length_', 'Region': 'Region', 'Comuna': 'Comuna', 'Provincia': 'Provincia', });
lyr_ComunadeSantiago_2.set('fieldAliases', {'fid': 'fid', 'objectid': 'objectid', 'shape_leng': 'shape_leng', 'dis_elec': 'dis_elec', 'cir_sena': 'cir_sena', 'cod_comuna': 'cod_comuna', 'codregion': 'codregion', 'st_area_sh': 'st_area_sh', 'st_length_': 'st_length_', 'Region': 'Region', 'Comuna': 'Comuna', 'Provincia': 'Provincia', });
lyr_RedvialcomunadeSantiago_3.set('fieldAliases', {'fid': 'fid', 'shape_leng': 'shape_leng', 'st_length_': 'st_length_', 'Nom_Ruta': 'Nom_Ruta', 'Rol_Mop': 'Rol_Mop', 'Clase_Ruta': 'Clase_Ruta', 'Tipo_Carpe': 'Tipo_Carpe', 'Catego': 'Catego', 'Cod_Region': 'Cod_Region', });
lyr_2022santiago_4.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'Año': 'Año', 'Región': 'Región', 'Comuna': 'Comuna', 'Calle_Uno': 'Calle_Uno', 'Calle_Dos': 'Calle_Dos', 'Número': 'Número', 'Claseaccid': 'Claseaccid', 'Cód_Regi': 'Cód_Regi', 'Cód_Zona': 'Cód_Zona', 'Zona': 'Zona', 'Ubicación': 'Ubicación', 'Intersecci': 'Intersecci', 'Ruta': 'Ruta', 'Ubicaci_1': 'Ubicaci_1', 'Siniestros': 'Siniestros', 'Fallecidos': 'Fallecidos', 'Graves': 'Graves', 'Menos_grav': 'Menos_grav', 'Leves': 'Leves', 'Ilesos': 'Ilesos', });
lyr_2021santiago_5.set('fieldAliases', {'fid': 'fid', 'POINT_X': 'POINT_X', 'POINT_Y': 'POINT_Y', 'REGION': 'REGION', 'COD_COMUN': 'COD_COMUN', 'COMUNA': 'COMUNA', 'CALLE_UNO': 'CALLE_UNO', 'CALLE_DOS': 'CALLE_DOS', 'NUMERO': 'NUMERO', 'DIR_GEOCOD': 'DIR_GEOCOD', 'PAIS': 'PAIS', 'TIPO': 'TIPO', 'Año': 'Año', 'Claseaccid': 'Claseaccid', 'Cód_Regi': 'Cód_Regi', 'Cód_Zona': 'Cód_Zona', 'Zona': 'Zona', 'Cód_Calle': 'Cód_Calle', 'Fallecidos': 'Fallecidos', 'Graves': 'Graves', 'Menos_Grav': 'Menos_Grav', 'Leves': 'Leves', 'Ilesos': 'Ilesos', 'Siniestros': 'Siniestros', });
lyr_2020santiago_6.set('fieldAliases', {'fid': 'fid', 'DIR_GEOCOD': 'DIR_GEOCOD', 'LAT': 'LAT', 'LNG': 'LNG', 'VAL_COM': 'VAL_COM', 'Cód_Regi': 'Cód_Regi', 'Región': 'Región', 'Comuna': 'Comuna', 'Zona': 'Zona', 'Calle_Uno': 'Calle_Uno', 'Calle_Dos': 'Calle_Dos', 'Número': 'Número', 'Direccion': 'Direccion', 'Fallecidos': 'Fallecidos', 'Graves': 'Graves', 'Menos_Grav': 'Menos_Grav', 'Leves': 'Leves', 'Tipo_Usuar': 'Tipo_Usuar', 'FallecidoB': 'FallecidoB', 'GraveBici': 'GraveBici', 'MgraveBici': 'MgraveBici', 'LeveBici': 'LeveBici', 'Accidentes': 'Accidentes', 'Año': 'Año', });
lyr_GranSantiago_1.set('fieldImages', {'fid': 'TextEdit', 'objectid': 'TextEdit', 'shape_leng': 'TextEdit', 'dis_elec': 'Range', 'cir_sena': 'Range', 'cod_comuna': 'Range', 'codregion': 'Range', 'st_area_sh': 'TextEdit', 'st_length_': 'TextEdit', 'Region': 'TextEdit', 'Comuna': 'TextEdit', 'Provincia': 'TextEdit', });
lyr_ComunadeSantiago_2.set('fieldImages', {'fid': 'TextEdit', 'objectid': 'TextEdit', 'shape_leng': 'TextEdit', 'dis_elec': 'Range', 'cir_sena': 'Range', 'cod_comuna': 'Range', 'codregion': 'Range', 'st_area_sh': 'TextEdit', 'st_length_': 'TextEdit', 'Region': 'TextEdit', 'Comuna': 'TextEdit', 'Provincia': 'TextEdit', });
lyr_RedvialcomunadeSantiago_3.set('fieldImages', {'fid': 'TextEdit', 'shape_leng': 'TextEdit', 'st_length_': 'TextEdit', 'Nom_Ruta': 'TextEdit', 'Rol_Mop': 'TextEdit', 'Clase_Ruta': 'Range', 'Tipo_Carpe': 'TextEdit', 'Catego': 'TextEdit', 'Cod_Region': 'Range', });
lyr_2022santiago_4.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'Año': 'Range', 'Región': 'TextEdit', 'Comuna': 'TextEdit', 'Calle_Uno': 'TextEdit', 'Calle_Dos': 'TextEdit', 'Número': 'Range', 'Claseaccid': 'Range', 'Cód_Regi': 'Range', 'Cód_Zona': 'Range', 'Zona': 'TextEdit', 'Ubicación': 'TextEdit', 'Intersecci': 'TextEdit', 'Ruta': 'TextEdit', 'Ubicaci_1': 'TextEdit', 'Siniestros': 'Range', 'Fallecidos': 'Range', 'Graves': 'Range', 'Menos_grav': 'Range', 'Leves': 'Range', 'Ilesos': 'Range', });
lyr_2021santiago_5.set('fieldImages', {'fid': 'TextEdit', 'POINT_X': 'TextEdit', 'POINT_Y': 'TextEdit', 'REGION': 'TextEdit', 'COD_COMUN': 'Range', 'COMUNA': 'TextEdit', 'CALLE_UNO': 'TextEdit', 'CALLE_DOS': 'TextEdit', 'NUMERO': 'Range', 'DIR_GEOCOD': 'TextEdit', 'PAIS': 'TextEdit', 'TIPO': 'TextEdit', 'Año': 'Range', 'Claseaccid': 'Range', 'Cód_Regi': 'Range', 'Cód_Zona': 'Range', 'Zona': 'TextEdit', 'Cód_Calle': 'Range', 'Fallecidos': 'Range', 'Graves': 'Range', 'Menos_Grav': 'Range', 'Leves': 'Range', 'Ilesos': 'Range', 'Siniestros': 'Range', });
lyr_2020santiago_6.set('fieldImages', {'fid': 'TextEdit', 'DIR_GEOCOD': 'TextEdit', 'LAT': 'TextEdit', 'LNG': 'TextEdit', 'VAL_COM': 'Range', 'Cód_Regi': 'Range', 'Región': 'TextEdit', 'Comuna': 'TextEdit', 'Zona': 'TextEdit', 'Calle_Uno': 'TextEdit', 'Calle_Dos': 'TextEdit', 'Número': 'Range', 'Direccion': 'TextEdit', 'Fallecidos': 'Range', 'Graves': 'Range', 'Menos_Grav': 'Range', 'Leves': 'Range', 'Tipo_Usuar': 'TextEdit', 'FallecidoB': 'Range', 'GraveBici': 'Range', 'MgraveBici': 'Range', 'LeveBici': 'Range', 'Accidentes': 'Range', 'Año': 'Range', });
lyr_GranSantiago_1.set('fieldLabels', {'fid': 'no label', 'objectid': 'no label', 'shape_leng': 'no label', 'dis_elec': 'no label', 'cir_sena': 'no label', 'cod_comuna': 'no label', 'codregion': 'no label', 'st_area_sh': 'no label', 'st_length_': 'no label', 'Region': 'no label', 'Comuna': 'no label', 'Provincia': 'no label', });
lyr_ComunadeSantiago_2.set('fieldLabels', {'fid': 'hidden field', 'objectid': 'hidden field', 'shape_leng': 'hidden field', 'dis_elec': 'hidden field', 'cir_sena': 'hidden field', 'cod_comuna': 'hidden field', 'codregion': 'hidden field', 'st_area_sh': 'hidden field', 'st_length_': 'hidden field', 'Region': 'inline label - always visible', 'Comuna': 'inline label - always visible', 'Provincia': 'inline label - always visible', });
lyr_RedvialcomunadeSantiago_3.set('fieldLabels', {'fid': 'hidden field', 'shape_leng': 'hidden field', 'st_length_': 'hidden field', 'Nom_Ruta': 'inline label - always visible', 'Rol_Mop': 'hidden field', 'Clase_Ruta': 'inline label - always visible', 'Tipo_Carpe': 'hidden field', 'Catego': 'hidden field', 'Cod_Region': 'hidden field', });
lyr_2022santiago_4.set('fieldLabels', {'fid': 'hidden field', 'id': 'hidden field', 'timestamp': 'hidden field', 'begin': 'hidden field', 'end': 'hidden field', 'extrude': 'hidden field', 'visibility': 'hidden field', 'drawOrder': 'hidden field', 'Año': 'inline label - always visible', 'Región': 'hidden field', 'Comuna': 'hidden field', 'Calle_Uno': 'inline label - always visible', 'Calle_Dos': 'inline label - always visible', 'Número': 'hidden field', 'Claseaccid': 'hidden field', 'Cód_Regi': 'hidden field', 'Cód_Zona': 'hidden field', 'Zona': 'hidden field', 'Ubicación': 'hidden field', 'Intersecci': 'hidden field', 'Ruta': 'hidden field', 'Ubicaci_1': 'hidden field', 'Siniestros': 'hidden field', 'Fallecidos': 'inline label - always visible', 'Graves': 'inline label - always visible', 'Menos_grav': 'inline label - always visible', 'Leves': 'inline label - always visible', 'Ilesos': 'inline label - always visible', });
lyr_2021santiago_5.set('fieldLabels', {'fid': 'hidden field', 'POINT_X': 'hidden field', 'POINT_Y': 'hidden field', 'REGION': 'hidden field', 'COD_COMUN': 'hidden field', 'COMUNA': 'hidden field', 'CALLE_UNO': 'inline label - always visible', 'CALLE_DOS': 'inline label - always visible', 'NUMERO': 'hidden field', 'DIR_GEOCOD': 'no label', 'PAIS': 'hidden field', 'TIPO': 'hidden field', 'Año': 'inline label - always visible', 'Claseaccid': 'hidden field', 'Cód_Regi': 'hidden field', 'Cód_Zona': 'hidden field', 'Zona': 'hidden field', 'Cód_Calle': 'hidden field', 'Fallecidos': 'inline label - always visible', 'Graves': 'inline label - always visible', 'Menos_Grav': 'inline label - always visible', 'Leves': 'inline label - always visible', 'Ilesos': 'inline label - always visible', 'Siniestros': 'hidden field', });
lyr_2020santiago_6.set('fieldLabels', {'fid': 'hidden field', 'DIR_GEOCOD': 'hidden field', 'LAT': 'hidden field', 'LNG': 'hidden field', 'VAL_COM': 'hidden field', 'Cód_Regi': 'hidden field', 'Región': 'hidden field', 'Comuna': 'hidden field', 'Zona': 'hidden field', 'Calle_Uno': 'inline label - always visible', 'Calle_Dos': 'inline label - always visible', 'Número': 'hidden field', 'Direccion': 'inline label - always visible', 'Fallecidos': 'inline label - always visible', 'Graves': 'hidden field', 'Menos_Grav': 'hidden field', 'Leves': 'hidden field', 'Tipo_Usuar': 'hidden field', 'FallecidoB': 'hidden field', 'GraveBici': 'inline label - always visible', 'MgraveBici': 'inline label - always visible', 'LeveBici': 'inline label - always visible', 'Accidentes': 'hidden field', 'Año': 'inline label - always visible', });
lyr_2020santiago_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});