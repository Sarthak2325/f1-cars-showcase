import Array "mo:core/Array";
import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Text "mo:core/Text";
import Order "mo:core/Order";

actor {
  type Car = {
    id : Nat;
    name : Text;
    team : Text;
    year : Nat;
    era : Text;
    engineSpec : Text;
    topSpeed : Text;
    horsepower : Text;
    description : Text;
    achievements : Text;
  };

  module Car {
    public func compare(car1 : Car, car2 : Car) : Order.Order {
      Nat.compare(car1.id, car2.id);
    };
  };

  let cars = Map.fromIter<Nat, Car>(
    [
      (
        1,
        {
          id = 1;
          name = "Ferrari F2004";
          team = "Ferrari";
          year = 2004;
          era = "Modern";
          engineSpec = "3.0L V10";
          topSpeed = "370 km/h";
          horsepower = "900 HP";
          description = "One of the most dominant cars in F1 history.";
          achievements = "15/18 race wins; Schumacher’s 7th title";
        },
      ),
      (
        2,
        {
          id = 2;
          name = "McLaren MP4/4";
          team = "McLaren";
          year = 1988;
          era = "Turbo";
          engineSpec = "1.5L V6 Turbo";
          topSpeed = "360 km/h";
          horsepower = "900 HP";
          description = "Iconic low-riding car built by Gordon Murray.";
          achievements = "15/16 race wins; Senna and Prost domination";
        },
      ),
      (
        3,
        {
          id = 3;
          name = "Williams FW14B";
          team = "Williams";
          year = 1992;
          era = "Electronic";
          engineSpec = "3.5L V10";
          topSpeed = "350 km/h";
          horsepower = "760 HP";
          description = "Innovative car with active suspension.";
          achievements = "Mansell’s dominant championship win";
        },
      ),
      (
        4,
        {
          id = 4;
          name = "Mercedes W11";
          team = "Mercedes";
          year = 2020;
          era = "Hybrid";
          engineSpec = "1.6L V6 Hybrid";
          topSpeed = "350 km/h";
          horsepower = "1000 HP";
          description = "Hybrid aero machine with DAS system.";
          achievements = "13 wins in the shortened COVID season";
        },
      ),
      (
        5,
        {
          id = 5;
          name = "Brabham BT52";
          team = "Brabham";
          year = 1983;
          era = "Turbo";
          engineSpec = "1.5L BMW Turbo";
          topSpeed = "350 km/h";
          horsepower = "950 HP";
          description = "Powerful ground effects car with BMW engine.";
          achievements = "Powerful turbo performance";
        },
      ),
      (
        6,
        {
          id = 6;
          name = "Lotus 72";
          team = "Lotus";
          year = 1970;
          era = "Classic";
          engineSpec = "3.0L V8";
          topSpeed = "310 km/h";
          horsepower = "430 HP";
          description = "Revolutionary car with wedge-shaped design.";
          achievements = "Rindt posthumous world championship";
        },
      ),
      (
        7,
        {
          id = 7;
          name = "Red Bull RB9";
          team = "Red Bull";
          year = 2013;
          era = "Modern";
          engineSpec = "2.4L V8";
          topSpeed = "350 km/h";
          horsepower = "820 HP";
          description = "Vettel’s dominant car with clever aero.";
          achievements = "KNighteen consecutive race wins";
        },
      ),
      (
        8,
        {
          id = 8;
          name = "Alfa Romeo 158 Alfetta";
          team = "Alfa Romeo";
          year = 1950;
          era = "Pre-War";
          engineSpec = "1.5L Supercharged";
          topSpeed = "290 km/h";
          horsepower = "350 HP";
          description = "Champion of the first F1 World Championship.";
          achievements = "Multiple Italian Grand Prix wins";
        },
      ),
      (
        9,
        {
          id = 9;
          name = "McLaren MP4/13";
          team = "McLaren";
          year = 1998;
          era = "Electronic";
          engineSpec = "3.0L V10";
          topSpeed = "355 km/h";
          horsepower = "800 HP";
          description = "Narrow car with top-end performance.";
          achievements = "Häkkinen drivers’ title";
        },
      ),
      (
        10,
        {
          id = 10;
          name = "Lotus 79";
          team = "Lotus";
          year = 1978;
          era = "Ground Effects";
          engineSpec = "3.0L V8";
          topSpeed = "310 km/h";
          horsepower = "430 HP";
          description = "First true ground effect F1 car.";
          achievements = "Andretti’s championship dominance";
        },
      ),
      (
        11,
        {
          id = 11;
          name = "Renault RS25";
          team = "Renault";
          year = 2005;
          era = "Modern";
          engineSpec = "3.0L V10";
          topSpeed = "340 km/h";
          horsepower = "880 HP";
          description = "Mild V10 engine with great driveability.";
          achievements = "Alonso’s first drivers’ championship";
        },
      ),
      (
        12,
        {
          id = 12;
          name = "Jordan 191";
          team = "Jordan";
          year = 1991;
          era = "Modern";
          engineSpec = "3.5L V8";
          topSpeed = "310 km/h";
          horsepower = "740 HP";
          description = "Strikingly designed car with dynamic profile.";
          achievements = "Schumacher's F1 debut car";
        },
      ),
      (
        13,
        {
          id = 13;
          name = "Mercedes W196";
          team = "Mercedes";
          year = 1954;
          era = "Classic";
          engineSpec = "2.5L Inline-8";
          topSpeed = "290 km/h";
          horsepower = "290 HP";
          description = "First world champion with fuel injection.";
          achievements = "Fangio drivers’ championship";
        },
      ),
      (
        14,
        {
          id = 14;
          name = "Brabham BT46B ‘Fan Car’";
          team = "Brabham";
          year = 1978;
          era = "Ground Effects";
          engineSpec = "3.0L Flat-12";
          topSpeed = "320 km/h";
          horsepower = "500 HP";
          description = "Revolutionary ground effect car.";
          achievements = "Only raced once at Swedish Grand Prix";
        },
      ),
    ].values(),
  );

  public query ({ caller }) func getCars() : async [Car] {
    cars.values().toArray().sort();
  };

  public query ({ caller }) func getCarById(id : Nat) : async ?Car {
    cars.get(id);
  };

  public query ({ caller }) func getCarsByEra(era : Text) : async [Car] {
    cars.values().toArray().filter(func(car) { Text.equal(car.era, era) });
  };
};
