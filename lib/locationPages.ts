type LocationPage = {
  fullName: string;
  city: string;
  state: string;
  cityState: string;
  slug: string;
};

const rawLocationList = `Agoura Hills CA
Alhambra CA
Arcadia CA
Artesia CA
Avalon CA
Azusa CA
Baldwin Park CA
Bell CA
Bell Gardens CA
Bellflower CA
Beverly Hills CA
Bradbury CA
Burbank CA
Calabasas CA
Carson CA
Cerritos CA
Claremont CA
Commerce CA
Compton CA
Covina CA
Cudahy CA
Culver City CA
Diamond Bar CA
Downey CA
Duarte CA
El Monte CA
El Segundo CA
Gardena CA
Glendale CA
Glendora CA
Hawaiian Gardens CA
Hawthorne CA
Hermosa Beach CA
Hidden Hills CA
Huntington Park CA
Industry CA
Inglewood CA
Irwindale CA
La Canada Flintridge CA
La Habra Heights CA
La Mirada CA
La Puente CA
La Verne CA
Lakewood CA
Lancaster CA
Lawndale CA
Lomita CA
Long Beach CA
Los Angeles CA
Lynwood CA
Malibu CA
Manhattan Beach CA
Maywood CA
Monrovia CA
Montebello CA
Monterey Park CA
Norwalk CA
Palmdale CA
Palos Verdes Estates CA
Paramount CA
Pasadena CA
Pico Rivera CA
Pomona CA
Rancho Palos Verdes CA
Redondo Beach CA
Rolling Hills CA
Rolling Hills Estates CA
Rosemead CA
San Dimas CA
San Fernando CA
San Gabriel CA
San Marino CA
Santa Clarita CA
Santa Fe Springs CA
Santa Monica CA
Sierra Madre CA
Signal Hill CA
South El Monte CA
South Gate CA
South Pasadena CA
Temple City CA
Torrance CA
Vernon CA
Walnut CA
West Covina CA
West Hollywood CA
Westlake Village CA
Whittier CA
Arlington Heights IL
Barrington IL
Bartlett IL
Bedford Park IL
Bellwood IL
Bensenville IL
Berkeley IL
Berwyn IL
Blue Island IL
Bridgeview IL
Broadview IL
Brookfield IL
Buffalo Grove IL
Burbank IL
Burnham IL
Calumet City IL
Calumet Park IL
Chicago IL
Chicago Heights IL
Chicago Ridge IL
Cicero IL
Country Club Hills IL
Countryside IL
Crestwood IL
Deerfield IL
Des Plaines IL
Dixmoor IL
Dolton IL
East Hazel Crest IL
Evanston IL
Evergreen Park IL
Flossmoor IL
Ford Heights IL
Forest Park IL
Forest View IL
Franklin Park IL
Glenview IL
Glenwood IL
Golf IL
Hanover Park IL
Harvey IL
Hazel Crest IL
Hickory Hills IL
Hillside IL
Hines IL
Hoffman Estates IL
Hometown IL
Homewood IL
Indian Head Park IL
Inverness IL
Justice IL
Kenilworth IL
La Grange IL
La Grange Park IL
Lansing IL
Lemont IL
Lincolnwood IL
Lyons IL
Markham IL
Matteson IL
Maywood IL
Melrose Park IL
Merrionette Park IL
Midlothian IL
Morton Grove IL
Mount Prospect IL
Niles IL
Norridge IL
North Riverside IL
Northbrook IL
Northfield IL
Oak Forest IL
Oak Lawn IL
Oak Park IL
Olympia Fields IL
Orland Hills IL
Orland Park IL
Palatine IL
Palos Heights IL
Palos Hills IL
Palos Park IL
Park Forest IL
Park Ridge IL
Phoenix IL
Posen IL
Prospect Heights IL
Richton Park IL
River Forest IL
River Grove IL
Riverdale IL
Riverside IL
Robbins IL
Rolling Meadows IL
Sauk Village IL
Schaumburg IL
Schiller Park IL
Skokie IL
South Barrington IL
South Chicago Heights IL
South Holland IL
Steger IL
Stickney IL
Stone Park IL
Streamwood IL
Summit IL
Thornton IL
Tinley Park IL
University Park IL
Westchester IL
Western Springs IL
Wheeling IL
Willow Springs IL
Wilmette IL
Winnetka IL
Worth IL
Baytown TX
Bellaire TX
Bunker Hill Village TX
Deer Park TX
El Lago TX
Friendswood TX
Galena Park TX
Hedwig Village TX
Hillshire Village TX
Houston TX
Humble TX
Hunters Creek Village TX
Jacinto City TX
Jersey Village TX
Katy TX
La Porte TX
League City TX
Morgan's Point TX
Nassau Bay TX
Pasadena TX
Piney Point Village TX
Seabrook TX
Shoreacres TX
South Houston TX
Spring Valley Village TX
Taylor Lake Village TX
Tomball TX
Webster TX
West University Place TX
Avondale AZ
Buckeye AZ
Carefree AZ
Cave Creek AZ
Chandler AZ
El Mirage AZ
Fountain Hills AZ
Gila Bend AZ
Gilbert AZ
Glendale AZ
Goodyear AZ
Litchfield Park AZ
Mesa AZ
Paradise Valley AZ
Peoria AZ
Phoenix AZ
Queen Creek AZ
Scottsdale AZ
Sun City AZ
Sun City West AZ
Surprise AZ
Tempe AZ
Tolleson AZ
Wickenburg AZ
Youngtown AZ
Carlsbad CA
Chula Vista CA
Coronado CA
Del Mar CA
El Cajon CA
Encinitas CA
Escondido CA
Imperial Beach CA
La Mesa CA
Lemon Grove CA
National City CA
Oceanside CA
Poway CA
San Diego CA
San Marcos CA
Santee CA
Solana Beach CA
Vista CA
Aliso Viejo CA
Anaheim CA
Brea CA
Buena Park CA
Costa Mesa CA
Cypress CA
Dana Point CA
Fountain Valley CA
Fullerton CA
Garden Grove CA
Huntington Beach CA
Irvine CA
La Habra CA
La Palma CA
Laguna Beach CA
Laguna Hills CA
Laguna Niguel CA
Laguna Woods CA
Lake Forest CA
Los Alamitos CA
Mission Viejo CA
Newport Beach CA
Orange CA
Placentia CA
Rancho Santa Margarita CA
San Clemente CA
San Juan Capistrano CA
Santa Ana CA
Seal Beach CA
Stanton CA
Tustin CA
Villa Park CA
Westminster CA
Yorba Linda CA
Banning CA
Beaumont CA
Blythe CA
Calimesa CA
Canyon Lake CA
Cathedral City CA
Coachella CA
Corona CA
Desert Hot Springs CA
Eastvale CA
Hemet CA
Indian Wells CA
Indio CA
Jurupa Valley CA
La Quinta CA
Lake Elsinore CA
Menifee CA
Moreno Valley CA
Murrieta CA
Norco CA
Palm Desert CA
Palm Springs CA
Perris CA
Rancho Mirage CA
Riverside CA
San Jacinto CA
Temecula CA
Wildomar CA
Adelanto CA
Apple Valley CA
Barstow CA
Big Bear Lake CA
Chino CA
Chino Hills CA
Colton CA
Fontana CA
Grand Terrace CA
Hesperia CA
Highland CA
Loma Linda CA
Montclair CA
Needles CA
Ontario CA
Rancho Cucamonga CA
Redlands CA
Rialto CA
San Bernardino CA
Twentynine Palms CA
Upland CA
Victorville CA
Yucaipa CA
Yucca Valley CA
Addison TX
Balch Springs TX
Carrollton TX
Cedar Hill TX
Cockrell Hill TX
Combine TX
Coppell TX
Dallas TX
DeSoto TX
Duncanville TX
Farmers Branch TX
Garland TX
Glenn Heights TX
Grand Prairie TX
Highland Park TX
Hutchins TX
Irving TX
Lancaster TX
Mesquite TX
Richardson TX
Rowlett TX
Sachse TX
Seagoville TX
Sunnyvale TX
University Park TX
Wilmer TX
Bronx NY
Brooklyn NY
Manhattan NY
Queens NY
Staten Island NY
Williamsburg NY
Bushwick NY
Bedford-Stuyvesant NY
Greenpoint NY
Park Slope NY
DUMBO NY
Red Hook NY
Sunset Park NY
Crown Heights NY
Flatbush NY
Canarsie NY
Brighton Beach NY
Coney Island NY
Bay Ridge NY
Bensonhurst NY
Dyker Heights NY
Sheepshead Bay NY
Midwood NY
Marine Park NY
Gravesend NY
Flatlands NY
Fort Greene NY
Clinton Hill NY
Prospect Heights NY
Prospect Park South NY
Carroll Gardens NY
Cobble Hill NY
Boerum Hill NY
Gowanus NY
Vinegar Hill NY
Downtown Brooklyn NY
East New York NY
Brownsville NY
Ocean Hill NY
Kensington NY
Windsor Terrace NY
Bath Beach NY
Manhattan Beach NY
Sea Gate NY
Mill Basin NY
Bergen Beach NY
Gerritsen Beach NY
Starrett City NY
San Jose CA
Austin TX
Jacksonville FL
Fort Worth TX
Columbus OH
Charlotte NC
Indianapolis IN
Seattle WA
Denver CO
Washington DC
Boston MA
El Paso TX
Nashville TN
Detroit MI
Portland OR
Memphis TN
Oklahoma City OK
Las Vegas NV
Louisville KY
Baltimore MD
Milwaukee WI
Albuquerque NM
Tucson AZ
Fresno CA
Sacramento CA
Kansas City MO
Atlanta GA
Colorado Springs CO
Omaha NE
Raleigh NC
Miami FL
Virginia Beach VA
Oakland CA
Minneapolis MN
Tulsa OK
Arlington TX
Tampa FL
New Orleans LA
Wichita KS
Bakersfield CA
Cleveland OH
Aurora CO
Honolulu HI
Corpus Christi TX
Lexington KY
Stockton CA
Henderson NV
Saint Paul MN
St. Louis MO
Cincinnati OH
Pittsburgh PA
Greensboro NC
Lincoln NE
Plano TX
Orlando FL
Newark NJ
Durham NC
Toledo OH
Fort Wayne IN
St. Petersburg FL
Laredo TX
Jersey City NJ
Madison WI
Lubbock TX
Reno NV
Buffalo NY
Winston-Salem NC
Chesapeake VA
Norfolk VA
Richmond VA
Boise ID
Spokane WA
Baton Rouge LA
Tacoma WA
Des Moines IA
Fayetteville NC
Birmingham AL
Rochester NY
Grand Rapids MI
Huntsville AL
Salt Lake City UT
Yonkers NY
Amarillo TX
Montgomery AL
Augusta GA
Akron OH
Little Rock AR
Columbus GA
Overland Park KS
Tallahassee FL
Cape Coral FL
Mobile AL
Knoxville TN
Shreveport LA
Worcester MA
Vancouver WA
Sioux Falls SD
Chattanooga TN
Brownsville TX
Fort Lauderdale FL
Providence RI
Newport News VA
Salem OR
Eugene OR
Springfield MO
Jackson MS
Alexandria VA
Clarksville TN
Savannah GA
Paterson NJ
Bridgeport CT
Syracuse NY
Midland TX
Murfreesboro TN
Miramar FL
Dayton OH
Olathe KS
Charleston SC
Warren MI
Hampton VA
Gainesville FL
Columbia SC
Cedar Rapids IA
Sterling Heights MI
New Haven CT
Stamford CT
Kent WA
Elizabeth NJ
Round Rock TX
Lafayette LA
Athens GA
Topeka KS
Fargo ND
Norman OK
Columbia MO
Abilene TX
Wilmington NC
Hartford CT
Pearland TX
Ann Arbor MI
Berkeley CA
Allentown PA
Odessa TX
Arvada CO
Cambridge MA
Sugar Land TX
Beaumont TX
Lansing MI
Evansville IN
Rochester MN
Independence MO
Provo UT
Clearwater FL
College Station TX
West Jordan UT
Palm Bay FL
North Charleston SC
Manchester NH
High Point NC
Lowell MA
West Palm Beach FL
Peoria IL
Everett WA
Ventura CA
Centennial CO
Lakeland FL
Gresham OR
Billings MT
Broken Arrow OK
Sandy Springs GA
Hillsboro OR
Waterbury CT
Santa Maria CA
Boulder CO
South Bend IN
San Mateo CA
Lewisville TX
Tyler TX
Davie FL
Allen TX
Orem UT
Rio Rancho NM`;

const stateMatchPattern = /^(.*)\s([A-Z]{2})$/;

function slugifyLocation(value: string) {
  return value
    .toLowerCase()
    .replace(/\./g, "")
    .replace(/'/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-+/g, "-");
}

const locationMap = new Map<string, LocationPage>();

for (const entry of rawLocationList.split("\n")) {
  const fullName = entry.trim();
  if (!fullName) {
    continue;
  }

  const stateMatch = fullName.match(stateMatchPattern);
  if (!stateMatch) {
    continue;
  }

  const city = stateMatch[1].trim();
  const state = stateMatch[2];
  const cityState = `${city}, ${state}`;
  const slug = `near-${slugifyLocation(fullName)}`;

  if (!locationMap.has(slug)) {
    locationMap.set(slug, {
      fullName,
      city,
      state,
      cityState,
      slug
    });
  }
}

export const locationPages = Array.from(locationMap.values());
export const locationSlugs = locationPages.map((item) => item.slug);

export function getLocationBySlug(slug: string) {
  return locationMap.get(slug);
}
