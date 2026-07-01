var wms_layers = [];

var format_Zonificacionestruct_ajustada_0 = new ol.format.GeoJSON();
var features_Zonificacionestruct_ajustada_0 = format_Zonificacionestruct_ajustada_0.readFeatures(json_Zonificacionestruct_ajustada_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Zonificacionestruct_ajustada_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Zonificacionestruct_ajustada_0.addFeatures(features_Zonificacionestruct_ajustada_0);
var lyr_Zonificacionestruct_ajustada_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Zonificacionestruct_ajustada_0, 
                style: style_Zonificacionestruct_ajustada_0,
                popuplayertitle: 'Zonificacion estruct_ajustada',
                interactive: true,
    title: 'Zonificacion estruct_ajustada<br />\
    <img src="./styles/legend/Zonificacionestruct_ajustada_0_0.png" /> ZUR-NHT<br />\
    <img src="./styles/legend/Zonificacionestruct_ajustada_0_1.png" /> ZUR-RE-A<br />\
    <img src="./styles/legend/Zonificacionestruct_ajustada_0_2.png" /> ZUR-RE-B<br />\
    <img src="./styles/legend/Zonificacionestruct_ajustada_0_3.png" /> ZND-RE-M<br />\
    <img src="./styles/legend/Zonificacionestruct_ajustada_0_4.png" /> ZND-RE-B<br />\
    <img src="./styles/legend/Zonificacionestruct_ajustada_0_5.png" /> ZUR-TR<br />\
    <img src="./styles/legend/Zonificacionestruct_ajustada_0_6.png" /> ZND-TR<br />\
    <img src="./styles/legend/Zonificacionestruct_ajustada_0_7.png" /> ZUR-IN<br />\
    <img src="./styles/legend/Zonificacionestruct_ajustada_0_8.png" /> ZND-IN<br />\
    <img src="./styles/legend/Zonificacionestruct_ajustada_0_9.png" /> ZRP-NA<br />\
    <img src="./styles/legend/Zonificacionestruct_ajustada_0_10.png" /> ZRP-AG<br />\
    <img src="./styles/legend/Zonificacionestruct_ajustada_0_11.png" /> ZRP-AF-I<br />\
    <img src="./styles/legend/Zonificacionestruct_ajustada_0_12.png" /> ZRP-AF-C<br />\
    <img src="./styles/legend/Zonificacionestruct_ajustada_0_13.png" /> ZRP-RP<br />\
    <img src="./styles/legend/Zonificacionestruct_ajustada_0_14.png" /> ZRP-MAF<br />\
    <img src="./styles/legend/Zonificacionestruct_ajustada_0_15.png" /> ZRC-MAF<br />\
    <img src="./styles/legend/Zonificacionestruct_ajustada_0_16.png" /> ZRC-FO<br />\
    <img src="./styles/legend/Zonificacionestruct_ajustada_0_17.png" /> ZRC-AG-1<br />\
    <img src="./styles/legend/Zonificacionestruct_ajustada_0_18.png" /> ZRC-AG-2<br />\
    <img src="./styles/legend/Zonificacionestruct_ajustada_0_19.png" /> ZRC-AG3<br />\
    <img src="./styles/legend/Zonificacionestruct_ajustada_0_20.png" /> ZRC<br />\
    <img src="./styles/legend/Zonificacionestruct_ajustada_0_21.png" /> <br />\
    <img src="./styles/legend/Zonificacionestruct_ajustada_0_22.png" /> <br />' });
var format_SNU_AptosMinimizacion_1 = new ol.format.GeoJSON();
var features_SNU_AptosMinimizacion_1 = format_SNU_AptosMinimizacion_1.readFeatures(json_SNU_AptosMinimizacion_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SNU_AptosMinimizacion_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SNU_AptosMinimizacion_1.addFeatures(features_SNU_AptosMinimizacion_1);
var lyr_SNU_AptosMinimizacion_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SNU_AptosMinimizacion_1, 
                style: style_SNU_AptosMinimizacion_1,
                popuplayertitle: 'SNU_AptosMinimizacion',
                interactive: true,
                title: '<img src="./styles/legend/SNU_AptosMinimizacion_1.png" /> SNU_AptosMinimizacion'
            });
var format_SectoresSU_2 = new ol.format.GeoJSON();
var features_SectoresSU_2 = format_SectoresSU_2.readFeatures(json_SectoresSU_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SectoresSU_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SectoresSU_2.addFeatures(features_SectoresSU_2);
var lyr_SectoresSU_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SectoresSU_2, 
                style: style_SectoresSU_2,
                popuplayertitle: 'Sectores SU',
                interactive: true,
    title: 'Sectores SU<br />\
    <img src="./styles/legend/SectoresSU_2_0.png" /> ZUR-IN<br />\
    <img src="./styles/legend/SectoresSU_2_1.png" /> ZUR-RE-A<br />\
    <img src="./styles/legend/SectoresSU_2_2.png" /> ZUR-TR<br />\
    <img src="./styles/legend/SectoresSU_2_3.png" /> <br />' });
var format_SectoresSUZ_3 = new ol.format.GeoJSON();
var features_SectoresSUZ_3 = format_SectoresSUZ_3.readFeatures(json_SectoresSUZ_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SectoresSUZ_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SectoresSUZ_3.addFeatures(features_SectoresSUZ_3);
var lyr_SectoresSUZ_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SectoresSUZ_3, 
                style: style_SectoresSUZ_3,
                popuplayertitle: 'Sectores SUZ',
                interactive: true,
    title: 'Sectores SUZ<br />\
    <img src="./styles/legend/SectoresSUZ_3_0.png" /> ZND-IN<br />\
    <img src="./styles/legend/SectoresSUZ_3_1.png" /> ZND-RE-B<br />\
    <img src="./styles/legend/SectoresSUZ_3_2.png" /> ZND-RE-M<br />\
    <img src="./styles/legend/SectoresSUZ_3_3.png" /> ZND-TER<br />\
    <img src="./styles/legend/SectoresSUZ_3_4.png" /> <br />' });
var format_ElementosAmbientalesyTerritoriales_4 = new ol.format.GeoJSON();
var features_ElementosAmbientalesyTerritoriales_4 = format_ElementosAmbientalesyTerritoriales_4.readFeatures(json_ElementosAmbientalesyTerritoriales_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ElementosAmbientalesyTerritoriales_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ElementosAmbientalesyTerritoriales_4.addFeatures(features_ElementosAmbientalesyTerritoriales_4);
var lyr_ElementosAmbientalesyTerritoriales_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ElementosAmbientalesyTerritoriales_4, 
                style: style_ElementosAmbientalesyTerritoriales_4,
                popuplayertitle: 'Elementos Ambientales y Territoriales',
                interactive: true,
    title: 'Elementos Ambientales y Territoriales<br />\
    <img src="./styles/legend/ElementosAmbientalesyTerritoriales_4_0.png" /> Elementos naturales protegidos<br />\
    <img src="./styles/legend/ElementosAmbientalesyTerritoriales_4_1.png" /> Suelo ALTA capacidad agrológica<br />\
    <img src="./styles/legend/ElementosAmbientalesyTerritoriales_4_2.png" /> Zonas verdes Red Primaria<br />' });
var format_Riesgos_5 = new ol.format.GeoJSON();
var features_Riesgos_5 = format_Riesgos_5.readFeatures(json_Riesgos_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Riesgos_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Riesgos_5.addFeatures(features_Riesgos_5);
var lyr_Riesgos_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Riesgos_5, 
                style: style_Riesgos_5,
                popuplayertitle: 'Riesgos',
                interactive: true,
    title: 'Riesgos<br />\
    <img src="./styles/legend/Riesgos_5_0.png" /> Zonas riesgo inundacion<br />\
    <img src="./styles/legend/Riesgos_5_1.png" /> UPaisaje MuyAlto/Alto <br />\
    <img src="./styles/legend/Riesgos_5_2.png" /> Zona de protección pozo<br />' });
var format_Conectores_6 = new ol.format.GeoJSON();
var features_Conectores_6 = format_Conectores_6.readFeatures(json_Conectores_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Conectores_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Conectores_6.addFeatures(features_Conectores_6);
var lyr_Conectores_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Conectores_6, 
                style: style_Conectores_6,
                popuplayertitle: 'Conectores',
                interactive: true,
    title: 'Conectores<br />\
    <img src="./styles/legend/Conectores_6_0.png" /> Terrestre<br />\
    <img src="./styles/legend/Conectores_6_1.png" /> Territorial<br />\
    <img src="./styles/legend/Conectores_6_2.png" /> Fluvial<br />' });
var format_Entornosdeproteccin_7 = new ol.format.GeoJSON();
var features_Entornosdeproteccin_7 = format_Entornosdeproteccin_7.readFeatures(json_Entornosdeproteccin_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Entornosdeproteccin_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Entornosdeproteccin_7.addFeatures(features_Entornosdeproteccin_7);
var lyr_Entornosdeproteccin_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Entornosdeproteccin_7, 
                style: style_Entornosdeproteccin_7,
                popuplayertitle: 'Entornos de protección',
                interactive: true,
    title: 'Entornos de protección<br />\
    <img src="./styles/legend/Entornosdeproteccin_7_0.png" /> Microrreservas<br />\
    <img src="./styles/legend/Entornosdeproteccin_7_1.png" /> Entorno protecc BIC<br />' });
var format_UnidadesPaisaje_8 = new ol.format.GeoJSON();
var features_UnidadesPaisaje_8 = format_UnidadesPaisaje_8.readFeatures(json_UnidadesPaisaje_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_UnidadesPaisaje_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_UnidadesPaisaje_8.addFeatures(features_UnidadesPaisaje_8);
var lyr_UnidadesPaisaje_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_UnidadesPaisaje_8, 
                opacity: 0.5,
                style: style_UnidadesPaisaje_8,
                popuplayertitle: 'UnidadesPaisaje',
                interactive: true,
    title: 'UnidadesPaisaje<br />\
    <img src="./styles/legend/UnidadesPaisaje_8_0.png" /> UP-01 Casco Urbano Residencial<br />\
    <img src="./styles/legend/UnidadesPaisaje_8_1.png" /> UP-02 Area Urbana Industrial<br />\
    <img src="./styles/legend/UnidadesPaisaje_8_2.png" /> UP-03 Area Residencial Baja Densidad<br />\
    <img src="./styles/legend/UnidadesPaisaje_8_3.png" /> UP-04 Area Residencial Viviendas Diseminadas<br />\
    <img src="./styles/legend/UnidadesPaisaje_8_4.png" /> UP-05 Area Cultivo Secano<br />\
    <img src="./styles/legend/UnidadesPaisaje_8_5.png" /> UP-06 Area Cultivo Regadio<br />\
    <img src="./styles/legend/UnidadesPaisaje_8_6.png" /> UP-07 Area Agroforestal<br />\
    <img src="./styles/legend/UnidadesPaisaje_8_7.png" /> UP-08 Area Forestal. Sierra de Chiva<br />\
    <img src="./styles/legend/UnidadesPaisaje_8_8.png" /> UP-08 Area Forestal. Sierra Perenchiza<br />\
    <img src="./styles/legend/UnidadesPaisaje_8_9.png" /> <br />' });
var format_RecursosPaisajisticos_9 = new ol.format.GeoJSON();
var features_RecursosPaisajisticos_9 = format_RecursosPaisajisticos_9.readFeatures(json_RecursosPaisajisticos_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RecursosPaisajisticos_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RecursosPaisajisticos_9.addFeatures(features_RecursosPaisajisticos_9);
var lyr_RecursosPaisajisticos_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RecursosPaisajisticos_9, 
                style: style_RecursosPaisajisticos_9,
                popuplayertitle: 'RecursosPaisajisticos',
                interactive: true,
    title: 'RecursosPaisajisticos<br />\
    <img src="./styles/legend/RecursosPaisajisticos_9_0.png" /> -<br />\
    <img src="./styles/legend/RecursosPaisajisticos_9_1.png" /> RP.01 CASTILLO DE CHIVA<br />\
    <img src="./styles/legend/RecursosPaisajisticos_9_2.png" /> RP.02 TORRETA DE CHIVA<br />\
    <img src="./styles/legend/RecursosPaisajisticos_9_3.png" /> RP.03 TORRE DE TELEGRAFIA OPTICA<br />\
    <img src="./styles/legend/RecursosPaisajisticos_9_4.png" /> RP.04 SANTUARIO DE LA VIRGEN DEL CASTILLO<br />\
    <img src="./styles/legend/RecursosPaisajisticos_9_5.png" /> RP.05 IGLESIA DE SAN JUAN BAUTISTA<br />\
    <img src="./styles/legend/RecursosPaisajisticos_9_6.png" /> RP.06 ERMITA DE SAN ISIDRO<br />\
    <img src="./styles/legend/RecursosPaisajisticos_9_7.png" /> RP.07 NEVERA DEL PICO<br />\
    <img src="./styles/legend/RecursosPaisajisticos_9_8.png" /> RP.08 AERÓDROMO DE CHIVA<br />\
    <img src="./styles/legend/RecursosPaisajisticos_9_9.png" /> RP.09 FUENTE DE LA VIRGEN<br />\
    <img src="./styles/legend/RecursosPaisajisticos_9_10.png" /> RP.10 FUENTE DE LOS CAÑOS<br />\
    <img src="./styles/legend/RecursosPaisajisticos_9_11.png" /> RP.11 PRESA DEL BARRANCO DE GALLEGO<br />\
    <img src="./styles/legend/RecursosPaisajisticos_9_12.png" /> RP.12 FUENTE MERENDERO<br />\
    <img src="./styles/legend/RecursosPaisajisticos_9_13.png" /> RP.13 FUENTE DE LA MURTA<br />\
    <img src="./styles/legend/RecursosPaisajisticos_9_14.png" /> RP.14 FUENTE CORACHAN<br />\
    <img src="./styles/legend/RecursosPaisajisticos_9_15.png" /> RP.15 FUENTE UMBRÍA<br />\
    <img src="./styles/legend/RecursosPaisajisticos_9_16.png" /> RP.16 FUENTE INCOLLA<br />\
    <img src="./styles/legend/RecursosPaisajisticos_9_17.png" /> RP.17 FUENTE VIÑAS<br />\
    <img src="./styles/legend/RecursosPaisajisticos_9_18.png" /> RP.18 FUENTE ROSENBLANC<br />\
    <img src="./styles/legend/RecursosPaisajisticos_9_19.png" /> RP.19 FUENTE DEL FORRAJE<br />\
    <img src="./styles/legend/RecursosPaisajisticos_9_20.png" /> RP.20 FUENTE DE LA ALHONDIGA<br />\
    <img src="./styles/legend/RecursosPaisajisticos_9_21.png" /> RP.21 FUENTE DEL ENEBRO<br />\
    <img src="./styles/legend/RecursosPaisajisticos_9_22.png" /> RP.22 FUENTE DE MARJANA<br />\
    <img src="./styles/legend/RecursosPaisajisticos_9_23.png" /> <br />' });
var format_ValoracinNHT_10 = new ol.format.GeoJSON();
var features_ValoracinNHT_10 = format_ValoracinNHT_10.readFeatures(json_ValoracinNHT_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ValoracinNHT_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ValoracinNHT_10.addFeatures(features_ValoracinNHT_10);
var lyr_ValoracinNHT_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ValoracinNHT_10, 
                style: style_ValoracinNHT_10,
                popuplayertitle: 'Valoración NHT',
                interactive: true,
    title: 'Valoración NHT<br />\
    <img src="./styles/legend/ValoracinNHT_10_0.png" /> Impropio<br />\
    <img src="./styles/legend/ValoracinNHT_10_1.png" /> Demolido<br />\
    <img src="./styles/legend/ValoracinNHT_10_2.png" /> Mal estado/ Ruina<br />\
    <img src="./styles/legend/ValoracinNHT_10_3.png" /> A conservar<br />\
    <img src="./styles/legend/ValoracinNHT_10_4.png" /> En construcción<br />\
    <img src="./styles/legend/ValoracinNHT_10_5.png" /> Resto<br />' });
var format_NiveldeproteccinNHT_11 = new ol.format.GeoJSON();
var features_NiveldeproteccinNHT_11 = format_NiveldeproteccinNHT_11.readFeatures(json_NiveldeproteccinNHT_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_NiveldeproteccinNHT_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_NiveldeproteccinNHT_11.addFeatures(features_NiveldeproteccinNHT_11);
var lyr_NiveldeproteccinNHT_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_NiveldeproteccinNHT_11, 
                style: style_NiveldeproteccinNHT_11,
                popuplayertitle: 'Nivel de protección NHT',
                interactive: true,
    title: 'Nivel de protección NHT<br />\
    <img src="./styles/legend/NiveldeproteccinNHT_11_0.png" /> Integral<br />\
    <img src="./styles/legend/NiveldeproteccinNHT_11_1.png" /> Tipológico<br />\
    <img src="./styles/legend/NiveldeproteccinNHT_11_2.png" /> Ambiental<br />\
    <img src="./styles/legend/NiveldeproteccinNHT_11_3.png" /> <br />' });
var format_PECastillo_12 = new ol.format.GeoJSON();
var features_PECastillo_12 = format_PECastillo_12.readFeatures(json_PECastillo_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PECastillo_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PECastillo_12.addFeatures(features_PECastillo_12);
var lyr_PECastillo_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PECastillo_12, 
                style: style_PECastillo_12,
                popuplayertitle: 'PE Castillo',
                interactive: true,
    title: 'PE Castillo<br />\
    <img src="./styles/legend/PECastillo_12_0.png" /> Ambito de Proteccion PE<br />\
    <img src="./styles/legend/PECastillo_12_1.png" /> Delimitación BIC<br />\
    <img src="./styles/legend/PECastillo_12_2.png" /> <br />' });
var format_ElementosCatalogo_13 = new ol.format.GeoJSON();
var features_ElementosCatalogo_13 = format_ElementosCatalogo_13.readFeatures(json_ElementosCatalogo_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ElementosCatalogo_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ElementosCatalogo_13.addFeatures(features_ElementosCatalogo_13);
var lyr_ElementosCatalogo_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ElementosCatalogo_13, 
                style: style_ElementosCatalogo_13,
                popuplayertitle: 'Elementos Catalogo',
                interactive: true,
    title: 'Elementos Catalogo<br />\
    <img src="./styles/legend/ElementosCatalogo_13_0.png" /> Arquitectura_Bien Inmueble<br />\
    <img src="./styles/legend/ElementosCatalogo_13_1.png" /> Arqueologico_Yacimientos<br />\
    <img src="./styles/legend/ElementosCatalogo_13_2.png" /> Bienes Etnologicos<br />\
    <img src="./styles/legend/ElementosCatalogo_13_3.png" /> Pozos y Fuentes<br />\
    <img src="./styles/legend/ElementosCatalogo_13_4.png" /> <br />' });
var format_BICsyBRLs_14 = new ol.format.GeoJSON();
var features_BICsyBRLs_14 = format_BICsyBRLs_14.readFeatures(json_BICsyBRLs_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BICsyBRLs_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BICsyBRLs_14.addFeatures(features_BICsyBRLs_14);
var lyr_BICsyBRLs_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BICsyBRLs_14, 
                style: style_BICsyBRLs_14,
                popuplayertitle: 'BICs y BRLs',
                interactive: true,
    title: 'BICs y BRLs<br />\
    <img src="./styles/legend/BICsyBRLs_14_0.png" /> Cultural - BIC<br />\
    <img src="./styles/legend/BICsyBRLs_14_1.png" /> Cultural - BRL<br />\
    <img src="./styles/legend/BICsyBRLs_14_2.png" /> Cultural - BIC-Yacimientos<br />\
    <img src="./styles/legend/BICsyBRLs_14_3.png" /> Paisaje - RP<br />\
    <img src="./styles/legend/BICsyBRLs_14_4.png" /> Natural - Cueva<br />' });
var format_LimiteNNSS_15 = new ol.format.GeoJSON();
var features_LimiteNNSS_15 = format_LimiteNNSS_15.readFeatures(json_LimiteNNSS_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LimiteNNSS_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LimiteNNSS_15.addFeatures(features_LimiteNNSS_15);
var lyr_LimiteNNSS_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LimiteNNSS_15, 
                style: style_LimiteNNSS_15,
                popuplayertitle: 'Limite NNSS',
                interactive: true,
                title: '<img src="./styles/legend/LimiteNNSS_15.png" /> Limite NNSS'
            });
var format_NcleoHistricoTradicionalNHT_16 = new ol.format.GeoJSON();
var features_NcleoHistricoTradicionalNHT_16 = format_NcleoHistricoTradicionalNHT_16.readFeatures(json_NcleoHistricoTradicionalNHT_16, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_NcleoHistricoTradicionalNHT_16 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_NcleoHistricoTradicionalNHT_16.addFeatures(features_NcleoHistricoTradicionalNHT_16);
var lyr_NcleoHistricoTradicionalNHT_16 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_NcleoHistricoTradicionalNHT_16, 
                style: style_NcleoHistricoTradicionalNHT_16,
                popuplayertitle: 'Núcleo Histórico Tradicional (NHT)',
                interactive: true,
                title: '<img src="./styles/legend/NcleoHistricoTradicionalNHT_16.png" /> Núcleo Histórico Tradicional (NHT)'
            });
var format_AreasFuncionales_17 = new ol.format.GeoJSON();
var features_AreasFuncionales_17 = format_AreasFuncionales_17.readFeatures(json_AreasFuncionales_17, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AreasFuncionales_17 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AreasFuncionales_17.addFeatures(features_AreasFuncionales_17);
var lyr_AreasFuncionales_17 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AreasFuncionales_17, 
                style: style_AreasFuncionales_17,
                popuplayertitle: 'AreasFuncionales',
                interactive: true,
    title: 'AreasFuncionales<br />\
    <img src="./styles/legend/AreasFuncionales_17_0.png" /> A<br />\
    <img src="./styles/legend/AreasFuncionales_17_1.png" /> B<br />\
    <img src="./styles/legend/AreasFuncionales_17_2.png" /> <br />' });
var format_LimiteTMChiva_2024_18 = new ol.format.GeoJSON();
var features_LimiteTMChiva_2024_18 = format_LimiteTMChiva_2024_18.readFeatures(json_LimiteTMChiva_2024_18, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LimiteTMChiva_2024_18 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LimiteTMChiva_2024_18.addFeatures(features_LimiteTMChiva_2024_18);
var lyr_LimiteTMChiva_2024_18 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LimiteTMChiva_2024_18, 
                style: style_LimiteTMChiva_2024_18,
                popuplayertitle: 'Limite TM Chiva_2024',
                interactive: true,
                title: '<img src="./styles/legend/LimiteTMChiva_2024_18.png" /> Limite TM Chiva_2024'
            });

var group_LimiteNHT = new ol.layer.Group({
                                layers: [lyr_LimiteNNSS_15,lyr_NcleoHistricoTradicionalNHT_16,],
                                fold: 'close',
                                title: 'Limite NHT'});
var group_CatalogoCulturalyNatural = new ol.layer.Group({
                                layers: [lyr_ValoracinNHT_10,lyr_NiveldeproteccinNHT_11,lyr_PECastillo_12,lyr_ElementosCatalogo_13,],
                                fold: 'close',
                                title: 'Catalogo Cultural y Natural'});
var group_CatalogoPaisaje = new ol.layer.Group({
                                layers: [lyr_UnidadesPaisaje_8,lyr_ElementosAmbientalesyTerritoriales_4,lyr_Riesgos_5,lyr_Conectores_6,lyr_Entornosdeproteccin_7,lyr_RecursosPaisajisticos_9,],
                                fold: 'close',
                                title: 'Catalogo Paisaje'});
var group_SectoresPGE = new ol.layer.Group({
                                layers: [lyr_SNU_AptosMinimizacion_1,lyr_SectoresSU_2,lyr_SectoresSUZ_3,],
                                fold: 'close',
                                title: 'Sectores PGE'});

var lyr_OpenStreetMap = new ol.layer.Tile({
                source: new ol.source.OSM(),
                title: 'OpenStreetMap',
                type: 'base',
                opacity: 1.0
            });

var lyr_GoogleSatellite = new ol.layer.Tile({
                source: new ol.source.XYZ({
                    attributions: 'Google',
                    url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
                }),
                title: 'Google Satellite',
                type: 'base',
                opacity: 1.0
            });

var lyr_CatastroWMS = new ol.layer.Tile({
                source: new ol.source.TileWMS({
                    url: 'https://ovc.catastro.meh.es/Cartografia/WMS/ServidorWMS.aspx',
                    params: {
                        'LAYERS': 'Catastro',
                        'VERSION': '1.1.1',
                        'FORMAT': 'image/png',
                        'TRANSPARENT': 'TRUE',
                        'TILED': true
                    },
                    serverType: 'mapserver'
                }),
                title: 'WMS Catastro',
                type: 'base',
                opacity: 1.0
            });

lyr_OpenStreetMap.setVisible(true);
lyr_GoogleSatellite.setVisible(false);
lyr_CatastroWMS.setVisible(false);
lyr_Zonificacionestruct_ajustada_0.setVisible(true);lyr_SNU_AptosMinimizacion_1.setVisible(true);lyr_SectoresSU_2.setVisible(true);lyr_SectoresSUZ_3.setVisible(true);lyr_ElementosAmbientalesyTerritoriales_4.setVisible(true);lyr_Riesgos_5.setVisible(true);lyr_Conectores_6.setVisible(true);lyr_Entornosdeproteccin_7.setVisible(true);lyr_UnidadesPaisaje_8.setVisible(true);lyr_RecursosPaisajisticos_9.setVisible(true);lyr_ValoracinNHT_10.setVisible(true);lyr_NiveldeproteccinNHT_11.setVisible(true);lyr_PECastillo_12.setVisible(true);lyr_ElementosCatalogo_13.setVisible(true);lyr_BICsyBRLs_14.setVisible(true);lyr_LimiteNNSS_15.setVisible(true);lyr_NcleoHistricoTradicionalNHT_16.setVisible(true);lyr_AreasFuncionales_17.setVisible(true);lyr_LimiteTMChiva_2024_18.setVisible(true);
var group_BaseMaps = new ol.layer.Group({
                                layers: [lyr_OpenStreetMap, lyr_GoogleSatellite, lyr_CatastroWMS],
                                fold: 'open',
                                title: 'Base Maps'});
var layersList = [group_BaseMaps,lyr_AreasFuncionales_17,lyr_Zonificacionestruct_ajustada_0,group_SectoresPGE,group_CatalogoPaisaje,group_CatalogoCulturalyNatural,lyr_BICsyBRLs_14,group_LimiteNHT,lyr_LimiteTMChiva_2024_18];

// Set 80% opacity (0.8) for all data layers except base maps
function setDataLayersOpacity() {
    layersList.forEach(function(layer) {
        // Skip the base maps group entirely
        if (typeof group_BaseMaps !== 'undefined' && layer === group_BaseMaps) {
            return;
        }
        if (layer && layer.get('type') !== 'base') {
            if (layer instanceof ol.layer.Group) {
                // Recursively set opacity for group layers
                layer.getLayers().forEach(function(sublayer) {
                    if (sublayer.get('type') !== 'base') {
                        sublayer.setOpacity(0.8);
                    }
                });
            } else {
                layer.setOpacity(0.8);
            }
        }
    });
}
setDataLayersOpacity();
lyr_Zonificacionestruct_ajustada_0.set('fieldAliases', {'id': 'id', 'Clas Actua': 'Clas Actua', 'Clas_Suelo': 'Clas_Suelo', 'Nombre': 'Nombre', 'Consolidad': 'Consolidad', 'Uso': 'Uso', 'Regulacion': 'Regulacion', 'Zon_Suelo': 'Zon_Suelo', 'Coment urb': 'Coment urb', 'urb-calif': 'urb-calif', 'CPM': 'CPM', 'Superfic C': 'Superfic C', 'Municipio': 'Municipio', 'Descri_zon': 'Descri_zon', });
lyr_SNU_AptosMinimizacion_1.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'cod_ine_mu': 'cod_ine_mu', 'cod_catast': 'cod_catast', 'noms_mun': 'noms_mun', 'refcat': 'refcat', 'tipo': 'tipo', 'clas_suelo': 'clas_suelo', 'porc_ocup': 'porc_ocup', 'area_const': 'area_const', 'area_total': 'area_total', 'numero_viv': 'numero_viv', 'viviendas_': 'viviendas_', 'anyos_dife': 'anyos_dife', 'anyos_list': 'anyos_list', 'url_parcel': 'url_parcel', 'url_downlo': 'url_downlo', });
lyr_SectoresSU_2.set('fieldAliases', {'id': 'id', 'Clas Actua': 'Clas Actua', 'Clas_Suelo': 'Clas_Suelo', 'Superficie': 'Superficie', 'Nombre': 'Nombre', 'Consolidad': 'Consolidad', 'Uso': 'Uso', 'Regulacion': 'Regulacion', 'Zon_Suelo': 'Zon_Suelo', 'Coment urb': 'Coment urb', 'urb-calif': 'urb-calif', 'CPM': 'CPM', 'Superfic C': 'Superfic C', 'Municipio': 'Municipio', 'Descri_zon': 'Descri_zon', 'Nombre Sec': 'Nombre Sec', 'Aprobado': 'Aprobado', 'Edificabil': 'Edificabil', 'Superf amb': 'Superf amb', 'OE-Sec_Zon': 'OE-Sec_Zon', 'OP-UE pend': 'OP-UE pend', 'PlaneamAsu': 'PlaneamAsu', 'Uso-estado': 'Uso-estado', });
lyr_SectoresSUZ_3.set('fieldAliases', {'id': 'id', 'Clas Actua': 'Clas Actua', 'Clas_Suelo': 'Clas_Suelo', 'Nombre': 'Nombre', 'Consolidad': 'Consolidad', 'Uso': 'Uso', 'Regulacion': 'Regulacion', 'Zon_Suelo': 'Zon_Suelo', 'Coment urb': 'Coment urb', 'urb-calif': 'urb-calif', 'CPM': 'CPM', 'Superfic C': 'Superfic C', 'Municipio': 'Municipio', 'Nom Sector': 'Nom Sector', });
lyr_ElementosAmbientalesyTerritoriales_4.set('fieldAliases', {'id': 'id', 'Clase': 'Clase', 'Tipo': 'Tipo', 'Nivel imp': 'Nivel imp', 'Elem Cal': 'Elem Cal', 'Elem inclu': 'Elem inclu', 'auxiliary_storage_labeling_positionx': 'auxiliary_storage_labeling_positionx', 'auxiliary_storage_labeling_positiony': 'auxiliary_storage_labeling_positiony', 'auxiliary_storage_labeling_lineanchorpercent': 'auxiliary_storage_labeling_lineanchorpercent', 'auxiliary_storage_labeling_lineanchorclipping': 'auxiliary_storage_labeling_lineanchorclipping', 'auxiliary_storage_labeling_lineanchortype': 'auxiliary_storage_labeling_lineanchortype', 'auxiliary_storage_labeling_lineanchortextpoint': 'auxiliary_storage_labeling_lineanchortextpoint', 'auxiliary_storage_labeling_labelrotation': 'auxiliary_storage_labeling_labelrotation', });
lyr_Riesgos_5.set('fieldAliases', {'id': 'id', 'Clase': 'Clase', 'Tipo': 'Tipo', 'Nivel imp': 'Nivel imp', 'Elem Cal': 'Elem Cal', 'Elem inclu': 'Elem inclu', });
lyr_Conectores_6.set('fieldAliases', {'id': 'id', 'Clase': 'Clase', 'Tipo': 'Tipo', 'Nivel imp': 'Nivel imp', 'Elem Cal': 'Elem Cal', 'EP No.RP': 'EP No.RP', 'EP Valorac': 'EP Valorac', 'Denominaci': 'Denominaci', 'auxiliary_storage_labeling_positionx': 'auxiliary_storage_labeling_positionx', 'auxiliary_storage_labeling_positiony': 'auxiliary_storage_labeling_positiony', 'auxiliary_storage_labeling_lineanchorpercent': 'auxiliary_storage_labeling_lineanchorpercent', 'auxiliary_storage_labeling_lineanchorclipping': 'auxiliary_storage_labeling_lineanchorclipping', 'auxiliary_storage_labeling_lineanchortype': 'auxiliary_storage_labeling_lineanchortype', 'auxiliary_storage_labeling_lineanchortextpoint': 'auxiliary_storage_labeling_lineanchortextpoint', 'auxiliary_storage_labeling_labelrotation': 'auxiliary_storage_labeling_labelrotation', });
lyr_Entornosdeproteccin_7.set('fieldAliases', {'id': 'id', 'Clase': 'Clase', 'Tipo': 'Tipo', 'Nivel imp': 'Nivel imp', 'Elem Cal': 'Elem Cal', 'Elem inclu': 'Elem inclu', });
lyr_UnidadesPaisaje_8.set('fieldAliases', {'id': 'id', 'Código': 'Código', 'Nom': 'Nom', 'Municipio': 'Municipio', 'Area': 'Area', 'VALORACIÓ': 'VALORACIÓ', 'X_labels': 'X_labels', 'Y_labels': 'Y_labels', 'Etiquet UP': 'Etiquet UP', 'Codig_etiq': 'Codig_etiq', });
lyr_RecursosPaisajisticos_9.set('fieldAliases', {'ID': 'ID', 'Denom': 'Denom', 'Municipio': 'Municipio', 'Codigo': 'Codigo', 'VALORACIO': 'VALORACIO', 'No.RP': 'No.RP', });
lyr_ValoracinNHT_10.set('fieldAliases', {'gml_id': 'gml_id', 'areaValue': 'areaValue', 'areaValue_': 'areaValue_', 'beginLifes': 'beginLifes', 'endLifespa': 'endLifespa', 'localId': 'localId', 'namespace': 'namespace', 'label': 'label', 'nationalCa': 'nationalCa', 'pos': 'pos', 'Nivel Prot': 'Nivel Prot', 'Valoració': 'Valoració', });
lyr_NiveldeproteccinNHT_11.set('fieldAliases', {'gml_id': 'gml_id', 'areaValue': 'areaValue', 'areaValue_': 'areaValue_', 'beginLifes': 'beginLifes', 'endLifespa': 'endLifespa', 'localId': 'localId', 'namespace': 'namespace', 'label': 'label', 'nationalCa': 'nationalCa', 'pos': 'pos', 'Nivel Prot': 'Nivel Prot', 'Valoració': 'Valoració', });
lyr_PECastillo_12.set('fieldAliases', {'gml_id': 'gml_id', 'areaValue': 'areaValue', 'areaValue_': 'areaValue_', 'beginLifes': 'beginLifes', 'endLifespa': 'endLifespa', 'localId': 'localId', 'namespace': 'namespace', 'label': 'label', 'nationalCa': 'nationalCa', 'pos': 'pos', });
lyr_ElementosCatalogo_13.set('fieldAliases', {'id': 'id', 'nombre': 'nombre', 'nº Catalo': 'nº Catalo', 'x': 'x', 'y': 'y', 'CODIGO': 'CODIGO', 'Tipo elem': 'Tipo elem', });
lyr_BICsyBRLs_14.set('fieldAliases', {'id': 'id', 'Catalog': 'Catalog', 'Denominaci': 'Denominaci', 'Tipo': 'Tipo', 'Categoría': 'Categoría', 'Entorno p': 'Entorno p', 'EP Valorac': 'EP Valorac', 'EP (No.RP)': 'EP (No.RP)', 'X': 'X', 'Y': 'Y', 'CODIGO': 'CODIGO', 'Tipo elem': 'Tipo elem', });
lyr_LimiteNNSS_15.set('fieldAliases', {'qc_id': 'qc_id', 'layer': 'layer', 'paperspace': 'paperspace', 'subclasses': 'subclasses', 'linetype': 'linetype', 'entityhand': 'entityhand', 'text': 'text', });
lyr_NcleoHistricoTradicionalNHT_16.set('fieldAliases', {'Layer': 'Layer', 'Text': 'Text', 'Superf C': 'Superf C', });
lyr_AreasFuncionales_17.set('fieldAliases', {'FID': 'FID', 'Superficie': 'Superficie', 'Superf C': 'Superf C', 'AreaFuncio': 'AreaFuncio', });
lyr_LimiteTMChiva_2024_18.set('fieldAliases', {'FID': 'FID', 'Superficie': 'Superficie', 'Superf C': 'Superf C', });
lyr_Zonificacionestruct_ajustada_0.set('fieldImages', {'id': 'TextEdit', 'Clas Actua': 'TextEdit', 'Clas_Suelo': 'TextEdit', 'Nombre': 'TextEdit', 'Consolidad': 'TextEdit', 'Uso': 'TextEdit', 'Regulacion': 'TextEdit', 'Zon_Suelo': 'TextEdit', 'Coment urb': 'TextEdit', 'urb-calif': 'TextEdit', 'CPM': 'TextEdit', 'Superfic C': 'TextEdit', 'Municipio': 'TextEdit', 'Descri_zon': 'TextEdit', });
lyr_SNU_AptosMinimizacion_1.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'cod_ine_mu': 'TextEdit', 'cod_catast': 'TextEdit', 'noms_mun': 'TextEdit', 'refcat': 'TextEdit', 'tipo': 'TextEdit', 'clas_suelo': 'TextEdit', 'porc_ocup': 'TextEdit', 'area_const': 'TextEdit', 'area_total': 'TextEdit', 'numero_viv': 'TextEdit', 'viviendas_': 'TextEdit', 'anyos_dife': 'TextEdit', 'anyos_list': 'TextEdit', 'url_parcel': 'TextEdit', 'url_downlo': 'TextEdit', });
lyr_SectoresSU_2.set('fieldImages', {'id': 'TextEdit', 'Clas Actua': 'TextEdit', 'Clas_Suelo': 'TextEdit', 'Superficie': 'TextEdit', 'Nombre': 'TextEdit', 'Consolidad': 'TextEdit', 'Uso': 'TextEdit', 'Regulacion': 'TextEdit', 'Zon_Suelo': 'TextEdit', 'Coment urb': 'TextEdit', 'urb-calif': 'TextEdit', 'CPM': 'TextEdit', 'Superfic C': 'TextEdit', 'Municipio': 'TextEdit', 'Descri_zon': 'TextEdit', 'Nombre Sec': 'TextEdit', 'Aprobado': 'TextEdit', 'Edificabil': 'TextEdit', 'Superf amb': 'TextEdit', 'OE-Sec_Zon': 'TextEdit', 'OP-UE pend': 'TextEdit', 'PlaneamAsu': 'TextEdit', 'Uso-estado': 'TextEdit', });
lyr_SectoresSUZ_3.set('fieldImages', {'id': 'TextEdit', 'Clas Actua': 'TextEdit', 'Clas_Suelo': 'TextEdit', 'Nombre': 'TextEdit', 'Consolidad': 'TextEdit', 'Uso': 'TextEdit', 'Regulacion': 'TextEdit', 'Zon_Suelo': 'TextEdit', 'Coment urb': 'TextEdit', 'urb-calif': 'TextEdit', 'CPM': 'TextEdit', 'Superfic C': 'TextEdit', 'Municipio': 'TextEdit', 'Nom Sector': 'TextEdit', });
lyr_ElementosAmbientalesyTerritoriales_4.set('fieldImages', {'id': 'TextEdit', 'Clase': 'TextEdit', 'Tipo': 'TextEdit', 'Nivel imp': 'TextEdit', 'Elem Cal': 'TextEdit', 'Elem inclu': 'TextEdit', 'auxiliary_storage_labeling_positionx': 'Hidden', 'auxiliary_storage_labeling_positiony': 'Hidden', 'auxiliary_storage_labeling_lineanchorpercent': 'TextEdit', 'auxiliary_storage_labeling_lineanchorclipping': 'TextEdit', 'auxiliary_storage_labeling_lineanchortype': 'TextEdit', 'auxiliary_storage_labeling_lineanchortextpoint': 'TextEdit', 'auxiliary_storage_labeling_labelrotation': 'Hidden', });
lyr_Riesgos_5.set('fieldImages', {'id': 'TextEdit', 'Clase': 'TextEdit', 'Tipo': 'TextEdit', 'Nivel imp': 'TextEdit', 'Elem Cal': 'TextEdit', 'Elem inclu': 'TextEdit', });
lyr_Conectores_6.set('fieldImages', {'id': 'TextEdit', 'Clase': 'TextEdit', 'Tipo': 'TextEdit', 'Nivel imp': 'TextEdit', 'Elem Cal': 'TextEdit', 'EP No.RP': 'TextEdit', 'EP Valorac': 'TextEdit', 'Denominaci': 'TextEdit', 'auxiliary_storage_labeling_positionx': 'Hidden', 'auxiliary_storage_labeling_positiony': 'Hidden', 'auxiliary_storage_labeling_lineanchorpercent': 'TextEdit', 'auxiliary_storage_labeling_lineanchorclipping': 'TextEdit', 'auxiliary_storage_labeling_lineanchortype': 'TextEdit', 'auxiliary_storage_labeling_lineanchortextpoint': 'TextEdit', 'auxiliary_storage_labeling_labelrotation': 'Hidden', });
lyr_Entornosdeproteccin_7.set('fieldImages', {'id': 'TextEdit', 'Clase': 'TextEdit', 'Tipo': 'TextEdit', 'Nivel imp': 'TextEdit', 'Elem Cal': 'TextEdit', 'Elem inclu': 'TextEdit', });
lyr_UnidadesPaisaje_8.set('fieldImages', {'id': 'TextEdit', 'Código': 'TextEdit', 'Nom': 'TextEdit', 'Municipio': 'TextEdit', 'Area': 'TextEdit', 'VALORACIÓ': 'TextEdit', 'X_labels': 'TextEdit', 'Y_labels': 'TextEdit', 'Etiquet UP': 'TextEdit', 'Codig_etiq': 'TextEdit', });
lyr_RecursosPaisajisticos_9.set('fieldImages', {'ID': 'TextEdit', 'Denom': 'TextEdit', 'Municipio': 'TextEdit', 'Codigo': 'TextEdit', 'VALORACIO': 'TextEdit', 'No.RP': 'TextEdit', });
lyr_ValoracinNHT_10.set('fieldImages', {'gml_id': 'TextEdit', 'areaValue': 'TextEdit', 'areaValue_': 'TextEdit', 'beginLifes': 'TextEdit', 'endLifespa': 'TextEdit', 'localId': 'TextEdit', 'namespace': 'TextEdit', 'label': 'TextEdit', 'nationalCa': 'TextEdit', 'pos': 'TextEdit', 'Nivel Prot': 'UniqueValues', 'Valoració': 'TextEdit', });
lyr_NiveldeproteccinNHT_11.set('fieldImages', {'gml_id': 'TextEdit', 'areaValue': 'TextEdit', 'areaValue_': 'TextEdit', 'beginLifes': 'TextEdit', 'endLifespa': 'TextEdit', 'localId': 'TextEdit', 'namespace': 'TextEdit', 'label': 'TextEdit', 'nationalCa': 'TextEdit', 'pos': 'TextEdit', 'Nivel Prot': 'UniqueValues', 'Valoració': '', });
lyr_PECastillo_12.set('fieldImages', {'gml_id': 'TextEdit', 'areaValue': 'TextEdit', 'areaValue_': 'TextEdit', 'beginLifes': 'TextEdit', 'endLifespa': 'TextEdit', 'localId': 'TextEdit', 'namespace': 'TextEdit', 'label': 'TextEdit', 'nationalCa': 'TextEdit', 'pos': 'TextEdit', });
lyr_ElementosCatalogo_13.set('fieldImages', {'id': 'TextEdit', 'nombre': 'TextEdit', 'nº Catalo': 'TextEdit', 'x': 'TextEdit', 'y': 'TextEdit', 'CODIGO': 'TextEdit', 'Tipo elem': 'TextEdit', });
lyr_BICsyBRLs_14.set('fieldImages', {'id': 'TextEdit', 'Catalog': 'TextEdit', 'Denominaci': 'TextEdit', 'Tipo': 'TextEdit', 'Categoría': 'TextEdit', 'Entorno p': 'TextEdit', 'EP Valorac': 'UniqueValues', 'EP (No.RP)': 'TextEdit', 'X': 'TextEdit', 'Y': 'TextEdit', 'CODIGO': '', 'Tipo elem': '', });
lyr_LimiteNNSS_15.set('fieldImages', {'qc_id': 'TextEdit', 'layer': 'TextEdit', 'paperspace': 'CheckBox', 'subclasses': 'TextEdit', 'linetype': 'TextEdit', 'entityhand': 'TextEdit', 'text': 'TextEdit', });
lyr_NcleoHistricoTradicionalNHT_16.set('fieldImages', {'Layer': 'TextEdit', 'Text': 'TextEdit', 'Superf C': 'TextEdit', });
lyr_AreasFuncionales_17.set('fieldImages', {'FID': 'TextEdit', 'Superficie': 'TextEdit', 'Superf C': 'TextEdit', 'AreaFuncio': 'TextEdit', });
lyr_LimiteTMChiva_2024_18.set('fieldImages', {'FID': 'TextEdit', 'Superficie': 'TextEdit', 'Superf C': 'TextEdit', });
lyr_Zonificacionestruct_ajustada_0.set('fieldLabels', {'id': 'hidden field', 'Clas Actua': 'no label', 'Clas_Suelo': 'no label', 'Nombre': 'no label', 'Consolidad': 'no label', 'Uso': 'no label', 'Regulacion': 'no label', 'Zon_Suelo': 'no label', 'Coment urb': 'no label', 'urb-calif': 'no label', 'CPM': 'no label', 'Superfic C': 'no label', 'Municipio': 'no label', 'Descri_zon': 'no label', });
lyr_SNU_AptosMinimizacion_1.set('fieldLabels', {'fid': 'hidden field', 'id': 'hidden field', 'cod_ine_mu': 'no label', 'cod_catast': 'no label', 'noms_mun': 'no label', 'refcat': 'no label', 'tipo': 'no label', 'clas_suelo': 'no label', 'porc_ocup': 'no label', 'area_const': 'no label', 'area_total': 'no label', 'numero_viv': 'no label', 'viviendas_': 'no label', 'anyos_dife': 'no label', 'anyos_list': 'no label', 'url_parcel': 'no label', 'url_downlo': 'no label', });
lyr_SectoresSU_2.set('fieldLabels', {'id': 'hidden field', 'Clas Actua': 'no label', 'Clas_Suelo': 'no label', 'Superficie': 'no label', 'Nombre': 'no label', 'Consolidad': 'no label', 'Uso': 'no label', 'Regulacion': 'no label', 'Zon_Suelo': 'no label', 'Coment urb': 'no label', 'urb-calif': 'no label', 'CPM': 'no label', 'Superfic C': 'no label', 'Municipio': 'no label', 'Descri_zon': 'no label', 'Nombre Sec': 'no label', 'Aprobado': 'no label', 'Edificabil': 'no label', 'Superf amb': 'no label', 'OE-Sec_Zon': 'no label', 'OP-UE pend': 'no label', 'PlaneamAsu': 'no label', 'Uso-estado': 'no label', });
lyr_SectoresSUZ_3.set('fieldLabels', {'id': 'hidden field', 'Clas Actua': 'no label', 'Clas_Suelo': 'no label', 'Nombre': 'no label', 'Consolidad': 'no label', 'Uso': 'no label', 'Regulacion': 'no label', 'Zon_Suelo': 'no label', 'Coment urb': 'no label', 'urb-calif': 'no label', 'CPM': 'no label', 'Superfic C': 'no label', 'Municipio': 'no label', 'Nom Sector': 'no label', });
lyr_ElementosAmbientalesyTerritoriales_4.set('fieldLabels', {'id': 'hidden field', 'Clase': 'no label', 'Tipo': 'no label', 'Nivel imp': 'no label', 'Elem Cal': 'no label', 'Elem inclu': 'no label', 'auxiliary_storage_labeling_lineanchorpercent': 'no label', 'auxiliary_storage_labeling_lineanchorclipping': 'no label', 'auxiliary_storage_labeling_lineanchortype': 'no label', 'auxiliary_storage_labeling_lineanchortextpoint': 'no label', });
lyr_Riesgos_5.set('fieldLabels', {'id': 'hidden field', 'Clase': 'no label', 'Tipo': 'no label', 'Nivel imp': 'no label', 'Elem Cal': 'no label', 'Elem inclu': 'no label', });
lyr_Conectores_6.set('fieldLabels', {'id': 'hidden field', 'Clase': 'no label', 'Tipo': 'no label', 'Nivel imp': 'no label', 'Elem Cal': 'no label', 'EP No.RP': 'no label', 'EP Valorac': 'no label', 'Denominaci': 'no label', 'auxiliary_storage_labeling_lineanchorpercent': 'no label', 'auxiliary_storage_labeling_lineanchorclipping': 'no label', 'auxiliary_storage_labeling_lineanchortype': 'no label', 'auxiliary_storage_labeling_lineanchortextpoint': 'no label', });
lyr_Entornosdeproteccin_7.set('fieldLabels', {'id': 'hidden field', 'Clase': 'no label', 'Tipo': 'no label', 'Nivel imp': 'no label', 'Elem Cal': 'no label', 'Elem inclu': 'no label', });
lyr_UnidadesPaisaje_8.set('fieldLabels', {'id': 'hidden field', 'Código': 'no label', 'Nom': 'no label', 'Municipio': 'no label', 'Area': 'no label', 'VALORACIÓ': 'no label', 'X_labels': 'no label', 'Y_labels': 'no label', 'Etiquet UP': 'no label', 'Codig_etiq': 'no label', });
lyr_RecursosPaisajisticos_9.set('fieldLabels', {'ID': 'hidden field', 'Denom': 'no label', 'Municipio': 'no label', 'Codigo': 'no label', 'VALORACIO': 'no label', 'No.RP': 'no label', });
lyr_ValoracinNHT_10.set('fieldLabels', {'gml_id': 'hidden field', 'areaValue': 'no label', 'areaValue_': 'no label', 'beginLifes': 'no label', 'endLifespa': 'no label', 'localId': 'no label', 'namespace': 'no label', 'label': 'no label', 'nationalCa': 'no label', 'pos': 'no label', 'Nivel Prot': 'no label', 'Valoració': 'no label', });
lyr_NiveldeproteccinNHT_11.set('fieldLabels', {'gml_id': 'hidden field', 'areaValue': 'no label', 'areaValue_': 'no label', 'beginLifes': 'no label', 'endLifespa': 'no label', 'localId': 'no label', 'namespace': 'no label', 'label': 'no label', 'nationalCa': 'no label', 'pos': 'no label', 'Nivel Prot': 'no label', 'Valoració': 'no label', });
lyr_PECastillo_12.set('fieldLabels', {'gml_id': 'hidden field', 'areaValue': 'no label', 'areaValue_': 'no label', 'beginLifes': 'no label', 'endLifespa': 'no label', 'localId': 'no label', 'namespace': 'no label', 'label': 'no label', 'nationalCa': 'no label', 'pos': 'no label', });
lyr_ElementosCatalogo_13.set('fieldLabels', {'id': 'hidden field', 'nombre': 'no label', 'nº Catalo': 'no label', 'x': 'no label', 'y': 'no label', 'CODIGO': 'no label', 'Tipo elem': 'no label', });
lyr_BICsyBRLs_14.set('fieldLabels', {'id': 'hidden field', 'Catalog': 'no label', 'Denominaci': 'no label', 'Tipo': 'no label', 'Categoría': 'no label', 'Entorno p': 'no label', 'EP Valorac': 'no label', 'EP (No.RP)': 'no label', 'X': 'no label', 'Y': 'no label', 'CODIGO': 'no label', 'Tipo elem': 'no label', });
lyr_LimiteNNSS_15.set('fieldLabels', {'qc_id': 'hidden field', 'layer': 'no label', 'paperspace': 'no label', 'subclasses': 'no label', 'linetype': 'no label', 'entityhand': 'no label', 'text': 'no label', });
lyr_NcleoHistricoTradicionalNHT_16.set('fieldLabels', {'Layer': 'no label', 'Text': 'no label', 'Superf C': 'no label', });
lyr_AreasFuncionales_17.set('fieldLabels', {'FID': 'hidden field', 'Superficie': 'no label', 'Superf C': 'no label', 'AreaFuncio': 'no label', });
lyr_LimiteTMChiva_2024_18.set('fieldLabels', {'FID': 'hidden field', 'Superficie': 'no label', 'Superf C': 'no label', });
