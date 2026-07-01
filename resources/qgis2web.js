
var map = new ol.Map({
    target: 'map',
    renderer: 'canvas',
    layers: layersList,
    view: new ol.View({
         maxZoom: 28, minZoom: 1
    })
});

//initial view - epsg:3857 coordinates if not "Match project CRS"
// Fit the extent and add a small margin so the whole municipality and surroundings are visible
var initialExtent = [-93028.062741, 4778704.219756, -56742.120970, 4799561.493373];
// use a padding (px) and a maxZoom reduction to show more surrounding area
map.getView().fit(initialExtent, {
    size: map.getSize(),
    padding: [50, 50, 50, 50]
});
// optionally zoom out one step to ensure margin on small screens
setTimeout(function() {
    try {
        var view = map.getView();
        var zoom = view.getZoom();
        if (typeof zoom === 'number') {
            view.setZoom(Math.max(view.getMinZoom ? view.getMinZoom() : 1, zoom - 1));
        }
    } catch (e) {
        console.log('Adjust initial zoom error:', e);
    }
}, 50);

//smoother zoom and pan
map.getView().setProperties({
    constrainResolution: false,
    enableRotation: false
});

//change cursor
function pointerOnFeature(evt) {
    if (evt.dragging) {
        return;
    }
    var hasFeature = map.hasFeatureAtPixel(evt.pixel, {
        layerFilter: function(layer) {
            return layer && (layer.get("interactive"));
        }
    });
    map.getViewport().style.cursor = hasFeature ? "pointer" : "";
}
map.on('pointermove', pointerOnFeature);
map.on('pointermove', onPointerMove);
function styleCursorMove() {
    map.on('pointerdrag', function() {
        map.getViewport().style.cursor = "move";
    });
    map.on('pointerup', function() {
        map.getViewport().style.cursor = "default";
    });
}
styleCursorMove();

////small screen definition
    var hasTouchScreen = map.getViewport().classList.contains('ol-touch');
    var isSmallScreen = window.innerWidth < 650;

////controls container

    //top left container
    var topLeftContainer = new ol.control.Control({
        element: (() => {
            var topLeftContainer = document.createElement('div');
            topLeftContainer.id = 'top-left-container';
            return topLeftContainer;
        })(),
    });
    map.addControl(topLeftContainer)

    //bottom left container
    var bottomLeftContainer = new ol.control.Control({
        element: (() => {
            var bottomLeftContainer = document.createElement('div');
            bottomLeftContainer.id = 'bottom-left-container';
            return bottomLeftContainer;
        })(),
    });
    map.addControl(bottomLeftContainer)
  
    //top right container
    var topRightContainer = new ol.control.Control({
        element: (() => {
            var topRightContainer = document.createElement('div');
            topRightContainer.id = 'top-right-container';
            return topRightContainer;
        })(),
    });
    map.addControl(topRightContainer)

    //bottom right container
    var bottomRightContainer = new ol.control.Control({
        element: (() => {
            var bottomRightContainer = document.createElement('div');
            bottomRightContainer.id = 'bottom-right-container';
            return bottomRightContainer;
        })(),
    });
    map.addControl(bottomRightContainer)

//popup
var container = document.getElementById('popup');
var content = document.getElementById('popup-content');
var closer = document.getElementById('popup-closer');
var sketch;
var popupContent = '';
var popupCoord = null;
var featuresPopupActive = false;

function stopMediaInPopup() {
    var mediaElements = container.querySelectorAll('audio, video');
    mediaElements.forEach(function(media) {
        media.pause();
        media.currentTime = 0;
    });
}
closer.onclick = function() {
    container.style.display = 'none';
    closer.blur();
    stopMediaInPopup();
    return false;
};
var overlayPopup = new ol.Overlay({
    element: container,
	autoPan: true
});
map.addOverlay(overlayPopup)
    
    
var NO_POPUP = 0
var ALL_FIELDS = 1

/**
 * Returns either NO_POPUP, ALL_FIELDS or the name of a single field to use for
 * a given layer
 * @param layerList {Array} List of ol.Layer instances
 * @param layer {ol.Layer} Layer to find field info about
 */
function getPopupFields(layerList, layer) {
    // Determine the index that the layer will have in the popupLayers Array,
    // if the layersList contains more items than popupLayers then we need to
    // adjust the index to take into account the base maps group
    var idx = layersList.indexOf(layer) - (layersList.length - popupLayers.length);
    return popupLayers[idx];
}

//highligth collection
var collection = new ol.Collection();
var featureOverlay = new ol.layer.Vector({
    map: map,
    source: new ol.source.Vector({
        features: collection,
        useSpatialIndex: false // optional, might improve performance
    }),
    style: [new ol.style.Style({
        stroke: new ol.style.Stroke({
            color: '#f0f',
            width: 2
        }),
        fill: new ol.style.Fill({
            color: 'rgba(255,0,255,0.15)'
        }),
    })],
    updateWhileAnimating: false, // reduce overhead during zoom/pan
    updateWhileInteracting: false // reduce overhead during drag
});

var doHighlight = true;
var doHover = false;

function encodeUrlPath(path) {
    if (!path || typeof path !== 'string') {
        return '';
    }
    return path.replace(/\\/g, '/').split('/').map(function(segment) {
        return encodeURIComponent(segment);
    }).join('/');
}

function normalizeFileUrl(url) {
    if (!url || typeof url !== 'string') {
        return '';
    }
    var normalized = url.trim().replace(/\\/g, '/');
    if (/^file:/i.test(normalized)) {
        normalized = normalized.replace(/^file:\/+/i, 'file:///');
    } else if (/^[a-zA-Z]:\//.test(normalized)) {
        normalized = 'file:///' + normalized;
    }
    return normalized;
}

function normalizeHtmlResource(fieldValue) {
    if (!fieldValue || typeof fieldValue !== 'string') {
        return fieldValue;
    }
    return fieldValue.replace(/(src|href)\s*=\s*(["'])([^"']*)\2/gi, function(match, attr, quote, url) {
        return attr + '=' + quote + normalizeFileUrl(url) + quote;
    });
}

// Simple function to convert URLs in text to clickable links
function linkify(text) {
    if (!text || typeof text !== 'string') {
        return text;
    }
    // Use Autolinker if available, otherwise fall back to simple regex
    if (typeof Autolinker !== 'undefined' && Autolinker.link) {
        try {
            return Autolinker.link(text);
        } catch(e) {
            console.log('Autolinker error:', e);
        }
    }
    // Fallback: simple regex to detect URLs
    var urlPattern = /(https?:\/\/[^\s<>"\)]+|www\.[^\s<>"\)]+|[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g;
    return text.replace(urlPattern, function(url) {
        if (url.indexOf('@') !== -1 && url.indexOf('mailto:') === -1) {
            return '<a href="mailto:' + url + '">' + url + '</a>';
        } else if (url.indexOf('http') === 0 || url.indexOf('https') === 0) {
            return '<a target="_blank" rel="noopener noreferrer" href="' + url + '">' + url + '</a>';
        } else {
            var href = url.indexOf('www.') === 0 ? 'http://' + url : url;
            return '<a target="_blank" rel="noopener noreferrer" href="' + href + '">' + url + '</a>';
        }
    });
}

function createPopupField(currentFeature, currentFeatureKeys, layer) {
    var popupText = '';
    for (var i = 0; i < currentFeatureKeys.length; i++) {
        if (currentFeatureKeys[i] != 'geometry' && currentFeatureKeys[i] != 'layerObject' && currentFeatureKeys[i] != 'idO') {
            var popupField = '';
            var fieldName = currentFeatureKeys[i];
        var specialResourceField = fieldName === 'Images' || fieldName === 'Link' || fieldName === 'Path' || fieldName === 'RelPath' || fieldName === 'Description';
        if (layer.get('fieldLabels')[fieldName] == "hidden field" && !specialResourceField) {
                continue;
            } else if (layer.get('fieldLabels')[fieldName] == "inline label - visible with data") {
                if (currentFeature.get(fieldName) == null) {
                    continue;
                }
            }
            if (layer.get('fieldLabels')[currentFeatureKeys[i]] == "inline label - always visible" ||
                layer.get('fieldLabels')[currentFeatureKeys[i]] == "inline label - visible with data") {
                popupField += '<th>' + layer.get('fieldAliases')[currentFeatureKeys[i]] + '</th><td>';
            } else {
                popupField += '<td colspan="2">';
            }
            if (layer.get('fieldLabels')[currentFeatureKeys[i]] == "header label - visible with data") {
                if (currentFeature.get(currentFeatureKeys[i]) == null) {
                    continue;
                }
            }
            if (layer.get('fieldLabels')[currentFeatureKeys[i]] == "header label - always visible" ||
                layer.get('fieldLabels')[currentFeatureKeys[i]] == "header label - visible with data") {
                popupField += '<strong>' + layer.get('fieldAliases')[currentFeatureKeys[i]] + '</strong><br />';
            }
            var fieldValue = currentFeature.get(currentFeatureKeys[i]);
            if (typeof fieldValue === 'string' && (fieldValue.indexOf('<img') !== -1 || fieldValue.indexOf('<a') !== -1)) {
                popupField += normalizeHtmlResource(fieldValue) + '</td>';
            } else if (currentFeatureKeys[i] === 'Link' || currentFeatureKeys[i] === 'Path' || currentFeatureKeys[i] === 'RelPath') {
                var fileUrl = normalizeFileUrl(fieldValue);
                popupField += fileUrl ? '<a target="_blank" rel="noopener noreferrer" href="' + fileUrl + '">' + linkify(fileUrl) + '</a></td>' : (fieldValue != null ? linkify(fieldValue.toLocaleString()) + '</td>' : '');
            } else if (layer.get('fieldImages')[currentFeatureKeys[i]] != "ExternalResource") {
                popupField += (fieldValue != null ? linkify(fieldValue.toLocaleString()) + '</td>' : '');
            } else {
                if (/\.(gif|jpg|jpeg|tif|tiff|png|avif|webp|svg)$/i.test(fieldValue)) {
                    popupField += (fieldValue != null ? '<img src="images/' + fieldValue.replace(/[\\\/:]/g, '_').trim() + '" /></td>' : '');
                } else if (/\.(mp4|webm|ogg|avi|mov|flv)$/i.test(fieldValue)) {
                    popupField += (fieldValue != null ? '<video controls><source src="images/' + fieldValue.replace(/[\\\/:]/g, '_').trim() + '" type="video/mp4">Il tuo browser no soporta el tag video.</video></td>' : '');
                } else if (/\.(mp3|wav|ogg|aac|flac)$/i.test(fieldValue)) {
                    popupField += (fieldValue != null ? '<audio controls><source src="images/' + fieldValue.replace(/[\\\/:]/g, '_').trim() + '" type="audio/mpeg">Il tuo browser no soporta el tag audio.</audio></td>' : '');
                } else {
                    popupField += (fieldValue != null ? linkify(fieldValue.toLocaleString()) + '</td>' : '');
                }
            }
            popupText += '<tr>' + popupField + '</tr>';
        }
    }
    return popupText;
}

function createPopupEntry(feature, layer, index) {
    var title = layer.get('popuplayertitle') || 'Detalle';
    if (typeof index !== 'undefined') {
        title += ' ' + (index + 1);
    }
    return {
        title: title,
        content: '<div class="popup-item"><table>' + createPopupField(feature, feature.getKeys(), layer) + '</table></div>'
    };
}
function renderPopupContent(entries) {
    if (!entries || entries.length === 0) {
        return '';
    }
    if (entries.length === 1) {
        // include the title when only one layer present
        return '<div class="popup-single-title"><b>' + entries[0].title + '</b></div>' + entries[0].content;
    }
    var html = '<div class="popup-tabs"><div class="popup-tab-buttons">';
    for (var i = 0; i < entries.length; i++) {
        html += '<button type="button" class="popup-tab-button' + (i === 0 ? ' active' : '') + '" data-tab="' + i + '">' + entries[i].title + '</button>';
    }
    html += '</div>';
    for (var j = 0; j < entries.length; j++) {
        html += '<div class="popup-tab-content' + (j === 0 ? ' active' : '') + '" data-tab="' + j + '">' + entries[j].content + '</div>';
    }
    html += '</div>';
    return html;
}

// Attach click listeners to popup tab buttons (called after content inserted)
function initPopupTabListeners() {
    var buttons = container.querySelectorAll('.popup-tab-button');
    buttons.forEach(function(button) {
        button.removeEventListener('click', handleTabClick);
        button.addEventListener('click', handleTabClick);
    });
}

function handleTabClick(evt) {
    evt.preventDefault();
    var button = evt.currentTarget || evt.target;
    if (!button || !button.dataset) {
        return;
    }
    var tab = button.dataset.tab;
    var wrapper = button.closest('.popup-tabs');
    if (!wrapper) {
        return;
    }
    var buttons = wrapper.querySelectorAll('.popup-tab-button');
    var panels = wrapper.querySelectorAll('.popup-tab-content');
    buttons.forEach(function(btn) {
        btn.classList.toggle('active', btn === button);
    });
    panels.forEach(function(panel) {
        panel.classList.toggle('active', panel.dataset.tab === tab);
    });
    // highlight features corresponding to this tab if we have them
    try {
        var idx = parseInt(tab, 10);
        if (!isNaN(idx) && currentPopupLayers && currentPopupLayers[idx]) {
            highlightFeaturesList(currentPopupLayers[idx].features);
        }
    } catch (e) {
        console.log('handleTabClick highlight error:', e);
    }
}

var highlight;
var currentPopupLayers = []; // [{title, layer, features: []}]

function highlightFeaturesList(features) {
    try {
        var src = featureOverlay.getSource();
        src.clear();
        if (!features || features.length === 0) return;
        // basic highlight style
        var hlStyle = new ol.style.Style({
            stroke: new ol.style.Stroke({ color: 'rgba(128,0,64,1.0)', width: 3 }),
            fill: new ol.style.Fill({ color: 'rgba(128,0,64,0.25)' })
        });
        featureOverlay.setStyle(hlStyle);
        features.forEach(function(f) {
            src.addFeature(f);
        });
    } catch (e) {
        console.log('highlightFeaturesList error:', e);
    }
}

function onPointerMove(evt) {
    if (evt.dragging) {
        return;
    }

    var pixel = map.getEventPixel(evt.originalEvent || evt);
    var coord = evt.coordinate;
    var currentFeature = null;
    var currentLayer = null;

    // Find the first feature at this pixel
    map.forEachFeatureAtPixel(pixel, function(feature, layer) {
        if (!currentFeature && layer && feature instanceof ol.Feature) {
            if (layer.get('interactive') || layer.get('interactive') === undefined) {
                currentFeature = feature;
                currentLayer = layer;
                return true; // Stop iteration
            }
        }
    });

    // Handle highlight on hover
    if (doHighlight) {
        if (currentFeature !== highlight) {
            // Remove previous highlight
            if (highlight) {
                featureOverlay.getSource().removeFeature(highlight);
            }
            
            // Add new highlight
            if (currentFeature && currentLayer) {
                try {
                    var highlightStyle = new ol.style.Style({
                        stroke: new ol.style.Stroke({
                            color: 'rgba(128, 0, 64, 1.00)',
                            width: 3
                        }),
                        fill: new ol.style.Fill({
                            color: 'rgba(128, 0, 64, 0.25)'
                        })
                    });
                    featureOverlay.getSource().addFeature(currentFeature);
                    featureOverlay.setStyle(highlightStyle);
                    console.log('Feature highlighted on mouse move');
                } catch(e) {
                    console.log('Error highlighting feature:', e);
                }
            }
            highlight = currentFeature;
        }
    }

    // Handle popup on hover (if doHover is true)
    if (doHover && currentFeature && currentLayer) {
        try {
            var popupEntries = [];
            popupEntries.push(createPopupEntry(currentFeature, currentLayer));
            var popupText = renderPopupContent(popupEntries);
            
            content.innerHTML = popupText;
            container.style.display = 'block';
            overlayPopup.setPosition(coord);
        } catch(e) {
            console.log('Error showing hover popup:', e);
        }
    }
}
function updatePopup() {
    if (popupContent) {
        content.innerHTML = popupContent;
        container.style.display = 'block';
		overlayPopup.setPosition(popupCoord);
        // Initialize tab listeners after the content is in the DOM
        setTimeout(function() {
            try {
                initPopupTabListeners();
            } catch (e) {
                console.log('initPopupTabListeners error:', e);
            }
        }, 0);
    } else {
        container.style.display = 'none';
        closer.blur();
        stopMediaInPopup();
    }
} 

function onSingleClickFeatures(evt) {
    if (sketch) {
        return;
    }
    var pixel = map.getEventPixel(evt.originalEvent);
    var coord = evt.coordinate;

    // Group features by layer to ensure one tab per layer
    var layerMap = {}; // key -> {layer: layerObj, features: [feature,...], title: title}

    map.forEachFeatureAtPixel(pixel, function(feature, layer) {
        if (!(layer && feature instanceof ol.Feature)) return;
        if (!(layer.get('interactive') || layer.get('interactive') === undefined)) return;

        // Decide whether to show popup for this layer (has visible fields)
        var doPopup = false;
        if (layer.get('fieldImages')) {
            for (var k in layer.get('fieldImages')) {
                if (layer.get('fieldImages')[k] !== 'Hidden') {
                    doPopup = true;
                    break;
                }
            }
        } else {
            doPopup = true;
        }
        if (!doPopup) return;

        var layerKey = (layer.get('popuplayertitle') || layer.get('title') || 'Layer') + '::' + (layer.__ol_uid || Math.random());
        if (!layerMap[layerKey]) {
            layerMap[layerKey] = { layer: layer, features: [], title: layer.get('popuplayertitle') || layer.get('title') || 'Detalle' };
        }
        layerMap[layerKey].features.push(feature);
    });

    var popupEntries = [];
    currentPopupLayers = [];
    for (var key in layerMap) {
        if (!layerMap.hasOwnProperty(key)) continue;
        var info = layerMap[key];
        var layer = info.layer;
        var features = info.features;
        // Build content: if multiple features, show each as a separate table inside the tab
        var contentHtml = '';
        for (var i = 0; i < features.length; i++) {
            contentHtml += '<div class="popup-item">';
            contentHtml += '<table>' + createPopupField(features[i], features[i].getKeys(), layer) + '</table>';
            contentHtml += '</div>';
        }
        popupEntries.push({ title: info.title, content: contentHtml });
        currentPopupLayers.push({ title: info.title, layer: layer, features: features });
    }

    if (popupEntries.length > 0) {
        var popupText = renderPopupContent(popupEntries);
        popupContent = popupText;
        popupCoord = coord;
        updatePopup();
        console.log('Popup updated with', popupEntries.length, 'layers');
    } else {
        console.log('No features found at click point');
    }
}

function onSingleClickWMS(evt) {
    if (doHover || sketch) {
        return;
    }
    var coord = evt.coordinate;
    var viewProjection = map.getView().getProjection();
    var viewResolution = map.getView().getResolution();

    for (var i = 0; i < wms_layers.length; i++) {
        if (wms_layers[i][1] && wms_layers[i][0].getVisible()) {
            var url = wms_layers[i][0].getSource().getFeatureInfoUrl(
                evt.coordinate, viewResolution, viewProjection, {
                    'INFO_FORMAT': 'text/html',
                });
            if (url) {
                const wmsTitle = wms_layers[i][0].get('popuplayertitle');
                var ldsRoller = '<div class="roller-switcher" style="height: 25px; width: 25px;"></div>';

                popupCoord = coord;
                popupContent += ldsRoller;
                updatePopup();

                var timeoutPromise = new Promise((resolve, reject) => {
                    setTimeout(() => {
                        reject(new Error('Timeout exceeded'));
                    }, 5000); // (5 second)
                });

                // Function to try fetch with different option
                function tryFetch(urls) {
                    if (urls.length === 0) {
                        return Promise.reject(new Error('All fetch attempts failed'));
                    }
                    return fetch(urls[0])
                        .then((response) => {
                            if (response.ok) {
                                return response.text();
                            } else {
                                throw new Error('Fetch failed');
                            }
                        })
                        .catch(() => tryFetch(urls.slice(1))); // Try next URL
                }

                // List of URLs to try
                // The first URL is the original, the second is the encoded version, and the third is the proxy
                const urlsToTry = [
                    url,
                    encodeURIComponent(url),
                    'https://api.allorigins.win/raw?url=' + encodeURIComponent(url)
                ];

                Promise.race([tryFetch(urlsToTry), timeoutPromise])
                    .then((html) => {
                        if (html.indexOf('<table') !== -1) {
                            popupContent += '<a><b>' + wmsTitle + '</b></a>';
                            popupContent += html + '<p></p>';
                            updatePopup();
                        }
                    })
                    .finally(() => {
                        setTimeout(() => {
                            var loaderIcon = document.querySelector('.roller-switcher');
                            if (loaderIcon) loaderIcon.remove();
                        }, 500); // (0.5 second)
                    });
            }
        }
    }
}

map.on('singleclick', onSingleClickFeatures);
map.on('singleclick', onSingleClickWMS);

// ============ DEBUG: Verificar que los listeners están registrados ============
console.log('Event listeners registered for singleclick');
console.log('LayersList:', layersList);
console.log('doHighlight:', doHighlight);
console.log('doHover:', doHover);

// Debug: log detailed layer state for troubleshooting missing layers
function logLayersState() {
    try {
        if (!Array.isArray(layersList)) {
            console.log('layersList is not an array:', layersList);
            return;
        }
        layersList.forEach(function(layer, idx) {
            if (!layer) {
                console.log('layersList[' + idx + '] is null/undefined');
                return;
            }
            var isGroup = layer instanceof ol.layer.Group;
            var title = layer.get('title') || layer.get('popuplayertitle') || (isGroup ? 'Group' : 'Layer');
            var visible = typeof layer.getVisible === 'function' ? layer.getVisible() : 'unknown';
            var type = layer.get('type') || (isGroup ? 'group' : 'unknown');
            console.log('Layer', idx, { title: title, isGroup: isGroup, visible: visible, type: type });
            if (isGroup) {
                var sublayers = layer.getLayers().getArray();
                sublayers.forEach(function(sl, sidx) {
                    console.log('  sublayer', sidx, { title: sl.get('title') || sl.get('popuplayertitle'), visible: sl.getVisible(), type: sl.get('type') });
                });
            }
        });
    } catch (e) {
        console.log('logLayersState error:', e);
    }
}
logLayersState();

//get container
var topLeftContainerDiv = document.getElementById('top-left-container')
var bottomLeftContainerDiv = document.getElementById('bottom-left-container')
var topRightContainerDiv = document.getElementById('top-right-container')
var bottomRightContainerDiv = document.getElementById('bottom-right-container')

// Normalize legend image URLs: ensure they point to ./styles/legend/*
function normalizeLegendImages() {
    try {
        var legendImgs = document.querySelectorAll('.ol-layerswitcher .legend img, .legend img');
        legendImgs.forEach(function(img) {
            if (!img || !img.getAttribute) return;
            var src = img.getAttribute('src') || '';
            if (!src) return;
            // If src already seems absolute or already points to styles/legend, skip prefixing
            if (!/^(https?:|file:|\/)/i.test(src) && !/styles\/legend\//i.test(src)) {
                src = './styles/legend/' + src.replace(/^\.\/?/, '').replace(/^styles\/legend\//i, '');
                img.setAttribute('src', src);
            }

            // attach onerror handler to attempt fallback filenames when 404 occurs
            (function(image) {
                if (!image) return;
                var tried = 0;
                var maxTries = 6; // try a few alternative suffixes
                var orig = image.getAttribute('src') || '';
                image.onerror = function() {
                    try {
                        tried++;
                        // If filename ends with _<num>.png, try replacing with _0, _1, _2, ...
                        var m = orig.match(/^(.*?_)(\d+)\.png(\?.*)?$/i);
                        var base, q;
                        if (m) {
                            base = m[1];
                            q = m[3] || '';
                            var tryIndex = (tried - 1); // 0-based
                            var newName = base + tryIndex + '.png' + q;
                            image.onerror = null; // prevent recursion until we set new handler below
                            image.src = newName;
                            // reattach handler to continue attempting
                            setTimeout(function() { image.onerror = image._legendOnError; }, 10);
                        } else {
                            // If no trailing index, try appending _0, _1, ...
                            var q2 = '';
                            var parts = orig.split('?');
                            if (parts.length > 1) { q2 = '?' + parts.slice(1).join('?'); }
                            var baseNoExt = orig.replace(/\.png(\?.*)?$/i, '');
                            var tryIndex2 = (tried - 1);
                            var newName2 = baseNoExt + '_' + tryIndex2 + '.png' + q2;
                            image.onerror = null;
                            image.src = newName2;
                            setTimeout(function() { image.onerror = image._legendOnError; }, 10);
                        }
                        // stop after maxTries
                        if (tried >= maxTries) {
                            image.onerror = null;
                        }
                    } catch (e) {
                        console.log('legend img fallback error:', e);
                        image.onerror = null;
                    }
                };
                // store reference to allow reattaching inside handler
                image._legendOnError = image.onerror;
            })(img);
        });
    } catch (e) {
        console.log('normalizeLegendImages error:', e);
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', normalizeLegendImages);
} else {
    // run once now and again shortly after layer switcher renders
    normalizeLegendImages();
    setTimeout(normalizeLegendImages, 500);
}

//title

//abstract


//geolocate



//measurement
let measuring = false;

	const measureButton = document.createElement('button');
	measureButton.className = 'measure-button fas fa-ruler';
	measureButton.title = 'Measure';

	const measureControl = document.createElement('div');
	measureControl.className = 'ol-unselectable ol-control measure-control';
	measureControl.appendChild(measureButton);
	map.getTargetElement().appendChild(measureControl);

	// Event handler
	function handleMeasure() {
	  if (!measuring) {
		selectLabel.style.display = "";
		map.addInteraction(draw);
		createHelpTooltip();
		createMeasureTooltip();
		measuring = true;
	  } else {
		selectLabel.style.display = "none";
		map.removeInteraction(draw);
		map.removeOverlay(helpTooltip);
		map.removeOverlay(measureTooltip);
		const staticTooltips = document.getElementsByClassName("tooltip-static");
		while (staticTooltips.length > 0) {
		  staticTooltips[0].parentNode.removeChild(staticTooltips[0]);
		}
		measureLayer.getSource().clear();
		sketch = null;
		measuring = false;
	  }
	}

	measureButton.addEventListener('click', handleMeasure);
	measureButton.addEventListener('touchstart', handleMeasure);

    map.on('pointermove', function(evt) {
        if (evt.dragging) {
            return;
        }
        if (measuring) {
            /** @type {string} */
            var helpMsg = 'Click to start drawing';
            if (sketch) {
                var geom = (sketch.getGeometry());
                if (geom instanceof ol.geom.Polygon) {
                    helpMsg = continuePolygonMsg;
                } else if (geom instanceof ol.geom.LineString) {
                    helpMsg = continueLineMsg;
                }
            }
            helpTooltipElement.innerHTML = helpMsg;
            helpTooltip.setPosition(evt.coordinate);
        }
    });
    

    var selectLabel = document.createElement("label");
    selectLabel.innerHTML = "&nbsp;Measure:&nbsp;";

    var typeSelect = document.createElement("select");
    typeSelect.id = "type";

    var measurementOption = [
        { value: "LineString", description: "Length" },
        { value: "Polygon", description: "Area" }
        ];
    measurementOption.forEach(function (option) {
        var optionElement = document.createElement("option");
        optionElement.value = option.value;
        optionElement.text = option.description;
        typeSelect.appendChild(optionElement);
    });

    selectLabel.appendChild(typeSelect);
    measureControl.appendChild(selectLabel);

    selectLabel.style.display = "none";
	/**
	 * Currently drawn feature.
	 * @type {ol.Feature}
	 */

	/**
	 * The help tooltip element.
	 * @type {Element}
	 */
	var helpTooltipElement;


	/**
	 * Overlay to show the help messages.
	 * @type {ol.Overlay}
	 */
	var helpTooltip;


	/**
	 * The measure tooltip element.
	 * @type {Element}
	 */
	var measureTooltipElement;


	/**
	 * Overlay to show the measurement.
	 * @type {ol.Overlay}
	 */
	var measureTooltip;


	/**
	 * Message to show when the user is drawing a line.
	 * @type {string}
	 */
	var continueLineMsg = 'Click to continue drawing the line';



	/**
	 * Message to show when the user is drawing a polygon.
	 * @type {string}
	 */
	var continuePolygonMsg = "1click continue, 2click close";


	var typeSelect = document.getElementById("type");
	var typeSelectForm = document.getElementById("form_measure");

	typeSelect.onchange = function (e) {		  
	  map.removeInteraction(draw);
	  addInteraction();
	  map.addInteraction(draw);		  
	};

	var measureLineStyle = new ol.style.Style({
	  stroke: new ol.style.Stroke({ 
		color: "rgba(0, 0, 255)", //blu
		lineDash: [10, 10],
		width: 4
	  }),
	  image: new ol.style.Circle({
		radius: 6,
		stroke: new ol.style.Stroke({
		  color: "rgba(255, 255, 255)", 
		  width: 1
		}),
	  })
	});

	var measureLineStyle2 = new ol.style.Style({	  
		stroke: new ol.style.Stroke({
			color: "rgba(255, 255, 255)", 
			lineDash: [10, 10],
			width: 2
		  }),
	  image: new ol.style.Circle({
		radius: 5,
		stroke: new ol.style.Stroke({
		  color: "rgba(0, 0, 255)", 
		  width: 1
		}),
			  fill: new ol.style.Fill({
		  color: "rgba(255, 204, 51, 0.4)", 
		}),
		  })
	});

	var labelStyle = new ol.style.Style({
	  text: new ol.style.Text({
		font: "14px Calibri,sans-serif",
		fill: new ol.style.Fill({
		  color: "rgba(0, 0, 0, 1)"
		}),
		stroke: new ol.style.Stroke({
		  color: "rgba(255, 255, 255, 1)",
		  width: 3
		})
	  })
	});

	var labelStyleCache = [];

	var styleFunction = function (feature, type) {
	  var styles = [measureLineStyle, measureLineStyle2];
	  var geometry = feature.getGeometry();
	  var type = geometry.getType();
	  var lineString;
	  if (!type || type === type) {
		if (type === "Polygon") {
		  lineString = new ol.geom.LineString(geometry.getCoordinates()[0]);
		} else if (type === "LineString") {
		  lineString = geometry;
		}
	  }
	  if (lineString) {
		var count = 0;
		lineString.forEachSegment(function (a, b) {
		  var segment = new ol.geom.LineString([a, b]);
		  var label = formatLength(segment);
		  if (labelStyleCache.length - 1 < count) {
			labelStyleCache.push(labelStyle.clone());
		  }
		  labelStyleCache[count].setGeometry(segment);
		  labelStyleCache[count].getText().setText(label);
		  styles.push(labelStyleCache[count]);
		  count++;
		});
	  }
	  return styles;
	};
	var source = new ol.source.Vector();

	var measureLayer = new ol.layer.Vector({
	  source: source,
	  displayInLayerSwitcher: false,
	  style: function (feature) {
		labelStyleCache = [];
		return styleFunction(feature);
	  }
	});

	map.addLayer(measureLayer);

	var draw; // global so we can remove it later
	function addInteraction() {
	  var type = typeSelect.value;
	  draw = new ol.interaction.Draw({
		source: source,
		type: /** @type {ol.geom.GeometryType} */ (type),
		style: function (feature) {
				  return styleFunction(feature, type);
				}
	  });

	  var listener;
	  draw.on('drawstart',
		  function(evt) {
			// set sketch
			sketch = evt.feature;

			/** @type {ol.Coordinate|undefined} */
			var tooltipCoord = evt.coordinate;

			listener = sketch.getGeometry().on('change', function(evt) {
			  var geom = evt.target;
			  var output;
			  if (geom instanceof ol.geom.Polygon) {
					  output = formatArea(/** @type {ol.geom.Polygon} */ (geom));
					  tooltipCoord = geom.getInteriorPoint().getCoordinates();
					} else if (geom instanceof ol.geom.LineString) {
					  output = formatLength(/** @type {ol.geom.LineString} */ (geom));
					  tooltipCoord = geom.getLastCoordinate();
					}
			  measureTooltipElement.innerHTML = output;
			  measureTooltip.setPosition(tooltipCoord);
			});
		  }, this);

	  draw.on('drawend',
		  function(evt) {
			measureTooltipElement.className = 'tooltip tooltip-static';
			measureTooltip.setOffset([0, -7]);
			// unset sketch
			sketch = null;
			// unset tooltip so that a new one can be created
			measureTooltipElement = null;
			createMeasureTooltip();
			ol.Observable.unByKey(listener);
		  }, this);
	}


	/**
	 * Creates a new help tooltip
	 */
	function createHelpTooltip() {
	  if (helpTooltipElement) {
		helpTooltipElement.parentNode.removeChild(helpTooltipElement);
	  }
	  helpTooltipElement = document.createElement('div');
	  helpTooltipElement.className = 'tooltip hidden';
	  helpTooltip = new ol.Overlay({
		element: helpTooltipElement,
		offset: [15, 0],
		positioning: 'center-left'
	  });
	  map.addOverlay(helpTooltip);
	}


	/**
	 * Creates a new measure tooltip
	 */
	function createMeasureTooltip() {
	  if (measureTooltipElement) {
		measureTooltipElement.parentNode.removeChild(measureTooltipElement);
	  }
	  measureTooltipElement = document.createElement('div');
	  measureTooltipElement.className = 'tooltip tooltip-measure';
	  measureTooltip = new ol.Overlay({
		element: measureTooltipElement,
		offset: [0, -15],
		positioning: 'bottom-center'
	  });
	  map.addOverlay(measureTooltip);
	}


  /**
  * format length output
  * @param {ol.geom.LineString} line
  * @return {string}
  */
  var formatLength = function(line) {
    var length;
    var coordinates = line.getCoordinates();
    length = 0;
    var sourceProj = map.getView().getProjection();
    for (var i = 0, ii = coordinates.length - 1; i < ii; ++i) {
        var c1 = ol.proj.transform(coordinates[i], sourceProj, 'EPSG:4326');
        var c2 = ol.proj.transform(coordinates[i + 1], sourceProj, 'EPSG:4326');
        length += ol.sphere.getDistance(c1, c2);
      }
    var output;
    if (length > 100) {
      output = (Math.round(length / 1000 * 100) / 100) +
          ' ' + 'km';
    } else {
      output = (Math.round(length * 100) / 100) +
          ' ' + 'm';
    }
    return output;
  };

  /**
  * Format area output.
  * @param {ol.geom.Polygon} polygon The polygon.
  * @return {string} Formatted area.
  */
	var formatArea = function (polygon) {
		var sourceProj = map.getView().getProjection();
		var geom = polygon.clone().transform(sourceProj, 'EPSG:3857');
		var area = Math.abs(ol.sphere.getArea(geom));
		var output;
		if (area > 1000000) {
			output = Math.round((area / 1000000) * 1000) / 1000 + ' ' + 'km<sup>2</sup>';
		} else {
			output = Math.round(area * 100) / 100 + ' ' + 'm<sup>2</sup>';
		}
		return output.replace('.', ',');
	};

  addInteraction();

  var parentElement = document.querySelector(".measure-control");
  var elementToMove = document.getElementById("form_measure");
  if (elementToMove && parentElement) {
    parentElement.insertBefore(elementToMove, parentElement.firstChild);
  }


//geocoder


//layer search


//scalebar


//layerswitcher

var layerSwitcher = new ol.control.LayerSwitcher({
    tipLabel: "Layers",
    target: 'top-right-container'
});
map.addControl(layerSwitcher);
// Force a render of the panel now that layers are defined
try { layerSwitcher.renderPanel(); } catch (e) { console.log('layerSwitcher.renderPanel error:', e); }
// Normalize any legend image paths that were just added to the DOM by the layer switcher
try {
    document.querySelectorAll('img').forEach(function(img) {
        var s = img.getAttribute('src');
        if (!s) return;
        if (s.indexOf('styles/legend/') === 0) {
            img.setAttribute('src', './' + s);
            return;
        }
        if (s.indexOf('/') === -1 && /\.(png|jpg|jpeg|gif|svg)$/i.test(s)) {
            img.setAttribute('src', './styles/legend/' + s);
        }
    });
} catch (e) { console.log('legend normalization after render error:', e); }
// Watch for dynamically added legend images (layer switcher may insert them later)
try {
    var lsContainer = document.querySelector('.ol-layerswitcher');
    if (lsContainer && window.MutationObserver) {
        var mo = new MutationObserver(function(mutations) {
            mutations.forEach(function(m) {
                if (m.addedNodes && m.addedNodes.length) {
                    normalizeLegendImages();
                }
            });
        });
        mo.observe(lsContainer, { childList: true, subtree: true });
    }
    // also call normalization when the layer switcher button is hovered (common render trigger)
    var lsButton = document.querySelector('.ol-layerswitcher button');
    if (lsButton) {
        lsButton.addEventListener('mouseover', function() { setTimeout(normalizeLegendImages, 50); });
    }
} catch (e) { console.log('legend observer setup error:', e); }
// Ensure all non-measure layers are available to the LayerSwitcher
try {
    layersList.forEach(function(layer) {
        if (!layer) return;
        if (layer instanceof ol.layer.Group) {
            layer.set('displayInLayerSwitcher', true);
            layer.getLayers().forEach(function(sublayer) {
                if (sublayer && typeof sublayer.set === 'function') {
                    sublayer.set('displayInLayerSwitcher', true);
                }
            });
        } else if (typeof layer.set === 'function') {
            layer.set('displayInLayerSwitcher', true);
        }
    });
    console.log('Ensured displayInLayerSwitcher=true for layers');
} catch (e) {
    console.log('Error setting displayInLayerSwitcher:', e);
}
    





//attribution
var bottomAttribution = new ol.control.Attribution({
  collapsible: false,
  collapsed: false,
  className: 'bottom-attribution'
});
map.addControl(bottomAttribution);

map.once('rendercomplete', function() {
  var bottomAttributionUl = bottomAttribution.element.querySelector('ul');
  if (bottomAttributionUl) {
    var layerAttrs = Array.from(bottomAttributionUl.querySelectorAll('li'))
      .map(function(li) { return li.innerHTML.trim(); }).filter(Boolean);
    var attribHtml = `
    <a href="https://github.com/qgis2web/qgis2web">qgis2web</a> &middot;
    <a href="https://openlayers.org/">OpenLayers</a> &middot;
    <a href="https://qgis.org/">QGIS</a>`;
    if (layerAttrs.length > 0) { attribHtml += ' &nbsp;|&nbsp; ' + layerAttrs.join(', '); }
    bottomAttributionUl.innerHTML = '<li>' + attribHtml + '</li>';
  }
});


// Disable "popup on hover" or "highlight on hover" if ol-control mouseover
var preDoHover = doHover;
var preDoHighlight = doHighlight;
var isPopupAllActive = false;
document.addEventListener('DOMContentLoaded', function() {
	if (doHover || doHighlight) {
		var controlElements = document.getElementsByClassName('ol-control');
		for (var i = 0; i < controlElements.length; i++) {
			controlElements[i].addEventListener('mouseover', function() { 
				doHover = false;
				doHighlight = false;
			});
			controlElements[i].addEventListener('mouseout', function() {
				doHover = preDoHover;
				if (isPopupAllActive) { return }
				doHighlight = preDoHighlight;
			});
		}
	}
});


//move controls inside containers, in order
    //zoom
    var zoomControl = document.getElementsByClassName('ol-zoom')[0];
    if (zoomControl) {
        topLeftContainerDiv.appendChild(zoomControl);
    }
    //geolocate
    if (typeof geolocateControl !== 'undefined') {
        topLeftContainerDiv.appendChild(geolocateControl);
    }
    //measure
    if (typeof measureControl !== 'undefined') {
        topLeftContainerDiv.appendChild(measureControl);
    }
    //geocoder
    var searchbar = document.getElementsByClassName('photon-geocoder-autocomplete ol-unselectable ol-control')[0];
    if (searchbar) {
        topLeftContainerDiv.appendChild(searchbar);
    }
    //search layer
    var searchLayerControl = document.getElementsByClassName('search-layer')[0];
    if (searchLayerControl) {
        topLeftContainerDiv.appendChild(searchLayerControl);
    }
    //scale line
    var scaleLineControl = document.getElementsByClassName('ol-scale-line')[0];
    if (scaleLineControl) {
        scaleLineControl.className += ' ol-control';
        bottomLeftContainerDiv.appendChild(scaleLineControl);
    }
    //attribution
    var attributionControl = document.getElementsByClassName('bottom-attribution')[0];
    if (attributionControl) {
        bottomRightContainerDiv.appendChild(attributionControl);
    }

// ============ BASE MAP SELECTOR ============
function initBasemapSelector() {
    const selector = document.getElementById('basemap-select');
    if (!selector) return;
    
    selector.addEventListener('change', function(event) {
        const selectedValue = event.target.value;
        
        // Hide all base maps
        lyr_OpenStreetMap.setVisible(false);
        lyr_GoogleSatellite.setVisible(false);
        lyr_CatastroWMS.setVisible(false);
        
        // Show selected base map
        switch(selectedValue) {
            case 'osm':
                lyr_OpenStreetMap.setVisible(true);
                break;
            case 'google':
                lyr_GoogleSatellite.setVisible(true);
                break;
            case 'catastro':
                lyr_CatastroWMS.setVisible(true);
                break;
        }
    });
}

// Initialize base map selector
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initBasemapSelector);
} else {
    initBasemapSelector();
}

// Normalize legend image paths that may be missing relative prefix or were inserted without path
document.addEventListener('DOMContentLoaded', function() {
    try {
        document.querySelectorAll('img').forEach(function(img) {
            var s = img.getAttribute('src');
            if (!s) return;
            // If src is like "styles/legend/..." ensure it becomes "./styles/legend/..."
            if (s.indexOf('styles/legend/') === 0) {
                img.setAttribute('src', './' + s);
                return;
            }
            // If src is just a filename (no slash) and a legend exists in styles/legend, redirect to it
            if (s.indexOf('/') === -1 && /\.(png|jpg|jpeg|gif|svg)$/i.test(s)) {
                img.setAttribute('src', './styles/legend/' + s);
            }
        });
    } catch (e) {
        console.log('legend path normalization error:', e);
    }
});