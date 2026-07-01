var size = 0;
var placement = 'point';

var style_ValoracinNHT_10 = function(feature, resolution) {
    return [new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(0, 102, 51, 0.9)', width: 1}),
        fill: new ol.style.Fill({color: 'rgba(102, 204, 153, 0.25)'}),
        image: new ol.style.Circle({
            radius: 6,
            fill: new ol.style.Fill({color: 'rgba(0, 153, 102, 0.9)'}),
            stroke: new ol.style.Stroke({color: 'rgba(255, 255, 255, 0.9)', width: 1})
        })
    })];
};
